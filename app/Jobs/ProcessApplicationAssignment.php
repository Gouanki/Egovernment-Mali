<?php

namespace App\Jobs;

use App\Models\Application;
use App\Models\Application_history;
use App\Models\User;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class ProcessApplicationAssignment implements ShouldQueue
{
    use Queueable;

    public $tries = 3;
    public $backoff = 60; // 1 minute delay between retries

    protected $applicationId;

    /**
     * Create a new job instance.
     */
    public function __construct(int $applicationId)
    {
        $this->applicationId = $applicationId;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $application = Application::findOrFail($this->applicationId);

            // Skip if already assigned
            if ($application->assigned_to_user_id) {
                Log::info("Application {$application->id} already assigned, skipping.");
                return;
            }

            // Get the current workflow step
            $workflow = $application->currentWorkflow;
            if (!$workflow) {
                Log::warning("No workflow found for application {$application->id}");
                return;
            }

            // Find eligible workers using load balancing algorithm
            $assignedWorker = $this->findLeastLoadedWorker($application, $workflow);

            if ($assignedWorker) {
                // Assign the application
                $application->update([
                    'assigned_to_user_id' => $assignedWorker->id,
                    'status' => 'in_review'
                ]);

                // Create assignment history
                Application_history::create([
                    'application_id' => $application->id,
                    'user_id' => null, // System assignment
                    'action' => 'assigned',
                    'payload' => json_encode([
                        'assigned_to' => $assignedWorker->id,
                        'assigned_by' => 'system',
                        'algorithm' => 'load_balanced',
                        'workflow_step' => $workflow->id
                    ])
                ]);

                Log::info("Application {$application->id} assigned to worker {$assignedWorker->id} via load balancing");
            } else {
                Log::warning("No eligible workers found for application {$application->id}");

                // Mark as pending for manual assignment
                $application->update(['status' => 'pending_assignment']);

                Application_history::create([
                    'application_id' => $application->id,
                    'user_id' => null,
                    'action' => 'assignment_failed',
                    'payload' => json_encode([
                        'reason' => 'no_eligible_workers',
                        'workflow_step' => $workflow->id
                    ])
                ]);
            }

        } catch (\Exception $e) {
            Log::error("Failed to process application assignment for ID {$this->applicationId}: " . $e->getMessage());
            throw $e; // Re-throw to trigger retry
        }
    }

    /**
     * Find the least loaded worker for the application using load balancing algorithm.
     */
    protected function findLeastLoadedWorker(Application $application, $workflow): ?User
    {
        // Get eligible workers from the same institution
        $eligibleWorkers = User::where('institution_id', $application->institution_id)
            ->where('role', $workflow->role_required)
            ->where('is_locked', false)
            ->whereNotNull('email_verified_at') // Only verified users
            ->get();

        if ($eligibleWorkers->isEmpty()) {
            return null;
        }

        // Calculate workload for each worker (number of pending applications)
        $workloads = [];
        foreach ($eligibleWorkers as $worker) {
            $pendingCount = $worker->assignedApplications()
                ->whereIn('status', ['in_review', 'pending'])
                ->count();
            $workloads[$worker->id] = $pendingCount;
        }

        // Sort by workload (ascending) - least loaded first
        asort($workloads);

        // Get the worker with minimum workload
        $minWorkload = reset($workloads);
        $leastLoadedWorkers = array_keys($workloads, $minWorkload);

        // If multiple workers have the same minimum workload, use round-robin
        if (count($leastLoadedWorkers) > 1) {
            // Use application ID for deterministic round-robin
            $index = $application->id % count($leastLoadedWorkers);
            $selectedWorkerId = $leastLoadedWorkers[$index];
        } else {
            $selectedWorkerId = $leastLoadedWorkers[0];
        }

        return $eligibleWorkers->find($selectedWorkerId);
    }

    /**
     * Handle job failure.
     */
    public function failed(\Throwable $exception): void
    {
        Log::error("ProcessApplicationAssignment job failed for application ID {$this->applicationId}: " . $exception->getMessage());

        // Mark application for manual assignment if job fails completely
        try {
            $application = Application::find($this->applicationId);
            if ($application && !$application->assigned_to_user_id) {
                $application->update(['status' => 'assignment_failed']);

                Application_history::create([
                    'application_id' => $application->id,
                    'user_id' => null,
                    'action' => 'assignment_job_failed',
                    'payload' => json_encode([
                        'error' => $exception->getMessage(),
                        'attempts' => $this->attempts()
                    ])
                ]);
            }
        } catch (\Exception $e) {
            Log::error("Failed to handle job failure for application {$this->applicationId}: " . $e->getMessage());
        }
    }
}
