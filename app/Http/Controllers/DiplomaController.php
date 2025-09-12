<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DiplomaController extends Controller
{
    //
    public function index(){
        return inertia('Admin/Diploma');
    }
}
