<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Institution extends Model
{
    protected $fillable = [
        'name',
        'type',
        'location_id',
        'address',
    ];

    /**
     * Get the location that the institution belongs to
     */
    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    /**
     * Get all users for this institution
     */
    public function users()
    {
        return $this->hasMany(User::class);
    }

    /**
     * Get available institution types
     */
    const TYPES = [
        'national' => 'National',
        'regional' => 'Regional',
        'local' => 'Local',
    ];


}
