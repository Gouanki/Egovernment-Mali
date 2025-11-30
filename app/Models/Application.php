<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Application extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'application_number',
        'service_id',
        'applicant_user_id',
        'location_id',
        'institution_id',
        'assigned_to_user_id',
        'status',
        'processing_notes',
        'priority',
        'submitted_at',
        'completed_at',
        'deadline_at',
        'notes',
        'current_workflow_step_id',
        'assigned_agent_id',
        'current_workflow_id',
        'step_started_at',
        'step_deadline_at',
    ];

    protected $casts = [
        'submitted_at' => 'datetime',
        'completed_at' => 'datetime',
        'deadline_at' => 'datetime',
        'step_started_at' => 'datetime',
        'step_deadline_at' => 'datetime',
        'priority' => 'integer',
    ];

    // Relationships
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function applicant(): BelongsTo
    {
        return $this->belongsTo(User::class, 'applicant_user_id');
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    public function institution(): BelongsTo
    {
        return $this->belongsTo(Institution::class);
    }


    public function documents(): HasMany
    {
        return $this->hasMany(Application_document::class);
    }

    public function history(): HasMany
    {
        return $this->hasMany(Application_history::class);
    }

    public function data(): HasMany
    {
        return $this->hasMany(Application_data::class);
    }

    public function assignedOfficer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to_user_id');
    }

    public function currentWorkflow(): BelongsTo
    {
        return $this->belongsTo(Workflow::class, 'current_workflow_id');
    }

}
