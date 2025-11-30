<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application_data extends Model
{
    protected $fillable = [
        'application_id',
        'form_field_id',
        'value',
    ];

    public function application()
    {
        return $this->belongsTo(Application::class);
    }

    public function formField()
    {
        return $this->belongsTo(Form_field::class);
    }
}
