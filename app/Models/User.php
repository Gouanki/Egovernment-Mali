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
     * Check if user is citizen
     */
    public function isCitizen(): bool
    {
        return $this->hasRole('citizen');
    }

    /**
     * Get role display name
     */
    public function getRoleDisplayAttribute(): string
    {
        return self::ROLES[$this->role] ?? 'Unknown';
    }

    /**
     * Get the institution that the user belongs to
     */
    public function institution()
    {
        return $this->belongsTo(Institution::class);
    }

}
