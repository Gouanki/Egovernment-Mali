<?php

use App\Http\Controllers\AdminApplicationController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\ClientDashboardController;
use App\Http\Controllers\ClientProfileController;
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
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\CitizenController;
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

    // Client dashboard for citizens
    Route::get('client/dashboard', [ClientDashboardController::class, 'index'])->name('client.dashboard');

    // Client profile management
    Route::get('client/profile', [ClientProfileController::class, 'index'])->name('client.profile');
    Route::put('client/profile', [ClientProfileController::class, 'update'])->name('client.profile.update');
    Route::put('client/profile/password', [ClientProfileController::class, 'updatePassword'])->name('client.profile.password');
});

// Admin routes : All route related to the admin are located here
Route::middleware(['auth'])->group(function () {
    Route::get('/admin/dashboard', [AdminController::class, 'index'])->name('admin.dashboard');
    // User Management - Split into Employees and Citizens
    Route::get('/admin/employees', [EmployeeController::class, 'index'])->name('admin.employees');
    Route::post('/admin/employees', [EmployeeController::class, 'store'])->name('admin.employees.store');
    Route::get('/admin/employees/{user}', [EmployeeController::class, 'show'])->name('admin.employees.show');
    Route::put('/admin/employees/{user}', [EmployeeController::class, 'update'])->name('admin.employees.update');
    Route::delete('/admin/employees/{user}', [EmployeeController::class, 'destroy'])->name('admin.employees.destroy');
    Route::post('/admin/employees/{user}/unlock', [EmployeeController::class, 'unlockAccount'])->name('admin.employees.unlock');

    // Citizen Management - View and Delete only
    Route::get('/admin/citizens', [CitizenController::class, 'index'])->name('admin.citizens');
    Route::get('/admin/citizens/{user}', [CitizenController::class, 'show'])->name('admin.citizens.show');
    Route::delete('/admin/citizens/{user}', [CitizenController::class, 'destroy'])->name('admin.citizens.destroy');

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
    Route::match(['put', 'post'], 'admin/service-categories/{serviceCategory}', [ServiceCategoryController::class, 'update'])->name('admin.service-categories.update');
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

    // Application Management
    Route::get('admin/applications', [AdminApplicationController::class, 'index'])->name('admin.applications');
    Route::get('admin/applications/{application}', [AdminApplicationController::class, 'show'])->name('admin.applications.show');
    Route::put('admin/applications/{application}/status', [AdminApplicationController::class, 'updateStatus'])->name('admin.applications.update-status');
    Route::post('admin/applications/{application}/assign', [AdminApplicationController::class, 'assign'])->name('admin.applications.assign');
    Route::put('admin/applications/{application}/workflow-progress', [AdminApplicationController::class, 'updateWorkflowProgress'])->name('admin.applications.workflow-progress');
    Route::post('admin/applications/{application}/assign-workflow', [AdminApplicationController::class, 'assignWorkflow'])->name('admin.applications.assign-workflow');
    Route::post('admin/applications/bulk-action', [AdminApplicationController::class, 'bulkAction'])->name('admin.applications.bulk-action');
    Route::post('admin/applications/{application}/manual-reassign', [AdminApplicationController::class, 'manualReassign'])->name('admin.applications.manual-reassign');
    Route::get('admin/workload-stats', [AdminApplicationController::class, 'getWorkloadStats'])->name('admin.workload-stats');
    Route::post('admin/bulk-load-balancing', [AdminApplicationController::class, 'bulkReassignForLoadBalancing'])->name('admin.bulk-load-balancing');
    Route::get('admin/applications/{application}/documents/{document}/download', [ApplicationController::class, 'downloadDocument'])->name('admin.applications.document.download');
});



//Clients routes : All route related to the client are located here
// Home
Route::get('/', [HomeController::class, 'index'])->name('client.home')->middleware(['web']);
// serices
Route::get('/services', [ServiceController::class, 'index'])->name('client.services');
Route::get('/api/services/search', [ServiceController::class, 'search'])->name('client.services.search');
// Service Form Stepper
Route::get('/services/{service}/apply', [FormController::class, 'serviceFormStepper'])->name('client.service.form');
// Application Submission - requires authentication
Route::post('/applications', [ApplicationController::class, 'store'])->name('applications.store')->middleware(['auth', 'verified']);
// Application Details and Cancellation - requires authentication
Route::get('/applications/{application}', [ApplicationController::class, 'detail'])->name('applications.detail')->middleware(['auth', 'verified']);
Route::get('/applications/{application}/edit', [ApplicationController::class, 'edit'])->name('applications.edit')->middleware(['auth', 'verified']);
Route::put('/applications/{application}', [ApplicationController::class, 'update'])->name('applications.update')->middleware(['auth', 'verified']);
Route::get('/api/applications/{application}', [ApplicationController::class, 'show'])->name('applications.show')->middleware(['auth', 'verified']);
Route::delete('/api/applications/{application}', [ApplicationController::class, 'cancel'])->name('applications.cancel')->middleware(['auth', 'verified']);
// File Download - requires authentication
Route::get('/applications/{application}/documents/{document}/download', [ApplicationController::class, 'downloadDocument'])->name('applications.document.download')->middleware(['auth', 'verified']);

// About
Route::get('/about', [ControllersHomeController::class, 'about'])->name('client.about');
// FormStepper
Route::get('/form-stepper', [FormController::class, 'formStepper'])->name('client.formStepper');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
