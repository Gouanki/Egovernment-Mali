<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application_history extends Model
{
    protected $fillable = [
        'application_id',
        'user_id',
        'action',
        'payload',
    ];

    protected $casts = [
        'payload' => 'array',
    ];

    public function application()
    {
        return $this->belongsTo(Application::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
