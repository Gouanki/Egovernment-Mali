<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Diploma extends Model
{
    protected $fillable = [
        'user_id',
        'institution_id',
        'diploma_type',
        'year',
        'serial_number',
        'digital_copy',
        'verified_at',
    ];

    protected $casts = [
        'verified_at' => 'datetime',
        'year' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function institution()
    {
        return $this->belongsTo(Institution::class);
    }
}
