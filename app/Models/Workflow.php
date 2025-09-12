<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Workflow extends Model
{
    protected $fillable = [
        'service_id',
        'name',
        'step_order',
        'role_required',
        'action_required',
    ];

    protected $casts = [
        'step_order' => 'integer',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
