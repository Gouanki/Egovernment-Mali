<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'phone',
        'address',
        'date_of_birth',
        'gender',
        'national_id',
        'institution_id',
        'is_locked',
        'failed_login_attempts',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'date_of_birth' => 'date',
        ];
    }

    /**
     * Available user roles
     */
    const ROLES = [
        'citizen' => 'Citizen',
        'agent' => 'Agent',
        'officer' => 'Officer',
        'manager' => 'Manager',
        'admin' => 'Administrator',
    ];

    /**
     * Check if user has a specific role
     */
    public function hasRole(string $role): bool
    {
        return $this->role === $role;
    }

    /**
     * Check if user is admin
     */
    public function isAdmin(): bool
    {
        return $this->hasRole('admin');
    }

    /**
     * Check if user is officer
     */
    public function isOfficer(): bool
    {
        return $this->hasRole('officer');
    }

    /**
     * Check if user is agent
     */
    public function isAgent(): bool
    {
        return $this->hasRole('agent');
    }

    /**
     * Check if user is manager
     */
    public function isManager(): bool
    {
        return $this->hasRole('manager');
    }

    /**
     * Check if user is citizen
     */
    public function isCitizen(): bool
    {
        return $this->hasRole('citizen');
    }

    /**
     * Get the institution that the user belongs to
     */
    public function institution()
    {
        return $this->belongsTo(Institution::class);
    }

    /**
     * Get applications assigned to this user (for officers/admins)
     */
    public function assignedApplications()
    {
        return $this->hasMany(Application::class, 'assigned_to_user_id');
    }

    /**
     * Get pending applications count for workload calculation
     */
    public function getPendingApplicationsCount(): int
    {
        return $this->assignedApplications()
            ->whereIn('status', ['in_review', 'pending'])
            ->count();
    }

    /**
     * Get workload information for this user
     */
    public function getWorkloadInfo(): array
    {
        $total = $this->assignedApplications()->count();
        $pending = $this->getPendingApplicationsCount();
        $completed = $this->assignedApplications()->where('status', 'completed')->count();
        $overdue = $this->assignedApplications()
            ->whereNotNull('deadline_at')
            ->where('deadline_at', '<', now())
            ->whereNotIn('status', ['completed', 'cancelled'])
            ->count();

        return [
            'total_assigned' => $total,
            'pending' => $pending,
            'completed' => $completed,
            'overdue' => $overdue,
            'completion_rate' => $total > 0 ? round(($completed / $total) * 100, 2) : 0,
            'workload_score' => $pending + ($overdue * 2), // Overdue applications count double
        ];
    }

    /**
     * Check if user is available for new assignments
     */
    public function isAvailableForAssignment(): bool
    {
        return !$this->is_locked &&
               $this->email_verified_at !== null &&
               in_array($this->role, ['agent', 'officer', 'manager', 'admin']);
    }


}
