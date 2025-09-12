<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service_category extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'description',
        'photo',
    ];

    public function services()
    {
        return $this->hasMany(Service::class);
    }
}
