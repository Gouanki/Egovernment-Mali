<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\Institution;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request)
    {
        // Check rate limiting status for better UX
        // First check if we have rate limit data from a failed login attempt
        $rateLimitRemaining = $request->session()->get('rateLimitRemaining');

        // If not, check current rate limit status
        if ($rateLimitRemaining === null) {
            try {
                $loginRequest = app(\App\Http\Requests\Auth\LoginRequest::class);
                $rateLimitRemaining = $loginRequest->getRateLimitRemainingTime();

            } catch (\Exception $e) {

                $rateLimitRemaining = null;
            }
        } else {
            Log::info('Using rate limit remaining from session:', ['time' => $rateLimitRemaining]);
        }

        return Inertia::render('auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => $request->session()->get('status'),
            'rateLimitRemaining' => $rateLimitRemaining,
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(Request $request): RedirectResponse
    {
        /** @var \App\Http\Requests\Auth\LoginRequest $loginRequest */
        $loginRequest = app(LoginRequest::class);
        $loginRequest->setContainer(app())->setRedirector(app('redirect'));

        try {
            $loginRequest->validateResolved();
            $loginRequest->authenticate();

            $request->session()->regenerate();

            $user = $request->user();

            // Auto-detect and redirect based on user role
            if ($user && $user->hasRole('citizen')) {
                return redirect()->intended(route('client.dashboard', absolute: false));
            }

            // Redirect government employees to admin dashboard
            if ($user && ($user->hasRole('admin') || $user->hasRole('manager') || $user->hasRole('officer') || $user->hasRole('agent'))) {
                return redirect()->intended(route('admin.dashboard', absolute: false));
            }

            // Default fallback for any other roles
            return redirect()->intended(route('client.home', absolute: false));

        } catch (\Illuminate\Validation\ValidationException $e) {
            // Get current rate limit status for the response
            $rateLimitRemaining = null;
            try {
                $rateLimitRemaining = $loginRequest->getRateLimitRemainingTime();
                Log::info('Rate limit remaining time after failed login:', ['time' => $rateLimitRemaining]);
            } catch (\Exception $ex) {
                Log::error('Error getting rate limit remaining time after failed login:', ['error' => $ex->getMessage()]);
            }

            // Redirect back with errors and rate limit status
            return redirect()->back()
                ->withErrors($e->errors())
                ->withInput($request->only('identifier'))
                ->with('rateLimitRemaining', $rateLimitRemaining);
        }
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
