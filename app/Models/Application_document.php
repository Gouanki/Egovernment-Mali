<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application_document extends Model
{
    protected $fillable = [
        'application_id',
        'file_path',
        'description',
        'uploaded_by',
        'verified_at',
    ];

    protected $casts = [
        'verified_at' => 'datetime',
    ];

    public function application()
    {
        return $this->belongsTo(Application::class);
    }

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
