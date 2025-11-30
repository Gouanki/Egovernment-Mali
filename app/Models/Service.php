<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use App\Models\Workflow;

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
        'subcategories',
        'subcategory_pricing',
    ];

    protected $casts = [
        'subcategories' => 'array',
        'subcategory_pricing' => 'array',
        'price' => 'decimal:2',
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

    public function workflows()
    {
        return $this->hasMany(Workflow::class)->orderBy('step_order');
    }

}
