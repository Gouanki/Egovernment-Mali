<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DiplomaController;
use App\Http\Controllers\FormController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\ServiceCategoryController;
use App\Http\Controllers\ServiceFormController;
use App\Http\Controllers\HomeController as ControllersHomeController;
use App\Http\Controllers\InstitutionController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WorkflowController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/welcome', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

// Admin routes : All route related to the admin are located here
Route::get('/admin/dashboard', [AdminController::class, 'index'])->name('admin.index');
// User Management
Route::get('/admin/users', [UserController::class, 'index'])->name('admin.users');
Route::post('/admin/users', [UserController::class, 'store'])->name('admin.users.store');
Route::get('/admin/users/{user}', [UserController::class, 'show'])->name('admin.users.show');
Route::put('/admin/users/{user}', [UserController::class, 'update'])->name('admin.users.update');
Route::delete('/admin/users/{user}', [UserController::class, 'destroy'])->name('admin.users.destroy');

// Location Management
Route::get('admin/locations', [LocationController::class, 'index'])->name('admin.locations');
Route::post('admin/locations', [LocationController::class, 'store'])->name('admin.locations.store');
Route::get('admin/locations/{location}', [LocationController::class, 'show'])->name('admin.locations.show');
Route::put('admin/locations/{location}', [LocationController::class, 'update'])->name('admin.locations.update');
Route::delete('admin/locations/{location}', [LocationController::class, 'destroy'])->name('admin.locations.destroy');

// Institution Management
Route::get('admin/institutions', [InstitutionController::class, 'index'])->name('admin.institutions');
Route::post('admin/institutions', [InstitutionController::class, 'store'])->name('admin.institutions.store');
Route::get('admin/institutions/{institution}', [InstitutionController::class, 'show'])->name('admin.institutions.show');
Route::put('admin/institutions/{institution}', [InstitutionController::class, 'update'])->name('admin.institutions.update');
Route::delete('admin/institutions/{institution}', [InstitutionController::class, 'destroy'])->name('admin.institutions.destroy');
// Service Management
Route::get('admin/service-categories', [ServiceCategoryController::class, 'index'])->name('admin.service-categories');
Route::post('admin/service-categories', [ServiceCategoryController::class, 'store'])->name('admin.service-categories.store');
Route::put('admin/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'update'])->name('admin.service-categories.update');
Route::delete('admin/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'destroy'])->name('admin.service-categories.destroy');

Route::get('admin/services', [ServiceController::class, 'index'])->name('admin.services');
Route::post('admin/services', [ServiceController::class, 'store'])->name('admin.services.store');
Route::put('admin/services/{service}', [ServiceController::class, 'update'])->name('admin.services.update');
Route::delete('admin/services/{service}', [ServiceController::class, 'destroy'])->name('admin.services.destroy');

Route::get('admin/service-form', [ServiceFormController::class, 'index'])->name('admin.service-form');
Route::post('admin/service-form', [ServiceFormController::class, 'store'])->name('admin.service-form.store');
Route::get('admin/service-form/{service}', [ServiceFormController::class, 'show'])->name('admin.service-form.show');
Route::delete('admin/service-form/{service}', [ServiceFormController::class, 'destroy'])->name('admin.service-form.destroy');
// Diploma Management
Route::get('admin/diplomas', [DiplomaController::class, 'index'])->name('admin.diplomas');
// Appointment Management
Route::get('admin/appointments', [AppointmentController::class, 'index'])->name('admin.appointments');
// Workflow Management
Route::get('admin/workflows', [WorkflowController::class, 'index'])->name('admin.workflows');



//Clients routes : All route related to the client are located here
// Home
Route::get('/', [HomeController::class, 'index'])->name('client.home');
// serices
Route::get('/services', [ServiceController::class, 'index'])->name('client.services');
// Service Form Stepper
Route::get('/services/{service}/apply', [FormController::class, 'serviceFormStepper'])->name('client.service.form');

// About
Route::get('/about', [ControllersHomeController::class, 'about'])->name('client.about');
// FormStepper
Route::get('/form-stepper', [FormController::class, 'formStepper'])->name('client.formStepper');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
