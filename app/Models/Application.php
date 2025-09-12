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
        'status',
        'priority',
        'submitted_at',
        'completed_at',
        'notes',
    ];

    protected $casts = [
        'submitted_at' => 'datetime',
        'completed_at' => 'datetime',
        'deadline_at' => 'datetime',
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

}
