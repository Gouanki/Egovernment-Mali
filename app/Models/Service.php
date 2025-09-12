<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;
    protected $fillable = [
        'service_category_id',
        'institution_id',
        'code',
        'title',
        'description',
        'price',
    ];

    public function serviceCategory()
    {
        return $this->belongsTo(Service_category::class);
    }

    public function institution()
    {
        return $this->belongsTo(Institution::class);
    }

    public function formFields()
    {
        return $this->hasMany(Form_field::class);
    }

}
