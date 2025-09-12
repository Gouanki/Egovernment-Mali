<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Form_field extends Model
{
    protected $fillable = [
        'service_id',
        'label',
        'type',
        'options',
        'validation_rules',
        'required',
        'order',
    ];

    protected $casts = [
        'options' => 'array',
        'validation_rules' => 'array',
        'required' => 'boolean',
        'order' => 'integer',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
