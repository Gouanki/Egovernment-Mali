<?php

namespace App\Http\Controllers;

use App\Models\Service_category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class HomeController extends Controller
{
    // index
    public function index(Request $request)
    {
        // Log home page access for debugging
        Log::info('Home page accessed', [
            'url' => $request->url(),
            'user' => $request->user() ? $request->user()->email : 'guest',
            'user_agent' => $request->userAgent(),
        ]);

        $serviceCategories = Service_category::paginate(3);

        return Inertia::render('clients/Home', [
            'serviceCategories' => $serviceCategories
        ]);
    }
    // about
    public function about()
    {        return Inertia::render('clients/About');
    }
}
