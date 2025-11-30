<?php

namespace App\Http\Requests\Auth;

use Illuminate\Auth\Events\Lockout;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'identifier' => ['required', 'string'],
            'password' => ['required', 'string'],
        ];
    }

    /**
     * Attempt to authenticate the request's credentials.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function authenticate(): void
    {
        $identifier = request()->input('identifier');

        // Find user by identifier (email, national_id, or phone)
        $user = \App\Models\User::where('email', $identifier)
            ->orWhere('national_id', $identifier)
            ->orWhere('phone', $identifier)
            ->first();

        if (!$user || !\Illuminate\Support\Facades\Hash::check(request()->input('password'), $user->password)) {
            // Handle failed login based on user type
            if ($user) {
                if ($user->hasRole('citizen')) {
                    // For citizens, use rate limiting (5 min lock)
                    $this->ensureIsNotRateLimited();
                    RateLimiter::hit($this->throttleKey());
                } else {
                    // For government workers, increment failed attempts and lock permanently after 5
                    $user->increment('failed_login_attempts');
                    if ($user->failed_login_attempts >= 3) {
                        $user->update(['is_locked' => true]);
                    }
                }
            } else {
                // User not found, still apply rate limiting
                $this->ensureIsNotRateLimited();
                RateLimiter::hit($this->throttleKey());
            }

            throw ValidationException::withMessages([
                'identifier' => __('auth.failed'),
            ]);
        }

        // Check account status
        if (!$user->hasRole('citizen') && $user->is_locked) {
            throw ValidationException::withMessages([
                'identifier' => __('auth.account_locked'),
            ]);
        }

        // Reset counters on successful login
        if (!$user->hasRole('citizen')) {
            $user->update(['failed_login_attempts' => 0]);
        } else {
            RateLimiter::clear($this->throttleKey());
        }

        // Log in user directly (no MFA)
        Auth::login($user, request()->boolean('remember'));
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        if (! RateLimiter::tooManyAttempts($this->throttleKey(), $this->maxAttempts())) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());
        $minutes = ceil($seconds / 60);

        throw ValidationException::withMessages([
            'identifier' => __('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => $minutes,
            ]),
        ]);
    }

    /**
     * Get the remaining time for rate limiting.
     */
    public function getRateLimitRemainingTime(): ?int
    {
        if (! RateLimiter::tooManyAttempts($this->throttleKey(), $this->maxAttempts())) {
            return null;
        }

        return RateLimiter::availableIn($this->throttleKey());
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        return Str::transliterate(Str::lower(request()->input('identifier')).'|'.request()->ip());
    }

    /**
     * Get the rate limit for the request (5 attempts per 5 minutes for citizens).
     */
    public function maxAttempts(): int
    {
        return 3;
    }

    /**
     * Get the decay minutes for the request.
     */
    public function decayMinutes(): int
    {
        return 5;
    }
}
