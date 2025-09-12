<?php

namespace App\Http\Controllers;

use App\Models\Service_category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    // index
    public function index()
    {
        $serviceCategories = Service_category::all();

        return Inertia::render('clients/Home', [
            'serviceCategories' => $serviceCategories
        ]);
    }
    // about
    public function about()
    {        return Inertia::render('clients/About');
    }
}
