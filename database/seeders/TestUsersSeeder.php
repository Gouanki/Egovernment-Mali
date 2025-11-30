<?php

namespace Database\Seeders;

use App\Models\Institution;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create or get an institution for government workers
        $institution = Institution::first();
        if (!$institution) {
            $institution = Institution::create([
                'name' => 'Ministry of Interior',
                'type' => 'national',
                'address' => 'Government Building, Capital City'
            ]);
        }

        // Create users for each role
        $usersData = [
            [
                'name' => 'Citizen User',
                'email' => 'citizen@example.com',
                'role' => 'citizen',
                'phone' => '+1234567890',
                'national_id' => 'NAT123456',
                'date_of_birth' => '1990-01-01',
                'gender' => 'male',
                'address' => 'Citizen Address, City',
                'institution_id' => null,
            ],
            [
                'name' => 'Agent User',
                'email' => 'agent@example.com',
                'role' => 'agent',
                'phone' => '+1234567891',
                'national_id' => 'NAT123457',
                'date_of_birth' => '1985-05-15',
                'gender' => 'female',
                'address' => 'Agent Address, City',
                'institution_id' => $institution->id,
            ],
            [
                'name' => 'Officer User',
                'email' => 'officer@example.com',
                'role' => 'officer',
                'phone' => '+1234567892',
                'national_id' => 'NAT123458',
                'date_of_birth' => '1980-03-20',
                'gender' => 'male',
                'address' => 'Officer Address, City',
                'institution_id' => $institution->id,
            ],
            [
                'name' => 'Manager User',
                'email' => 'manager@example.com',
                'role' => 'manager',
                'phone' => '+1234567893',
                'national_id' => 'NAT123459',
                'date_of_birth' => '1975-07-10',
                'gender' => 'female',
                'address' => 'Manager Address, City',
                'institution_id' => $institution->id,
            ],
            [
                'name' => 'Admin User',
                'email' => 'admin@example.com',
                'role' => 'admin',
                'phone' => '+1234567894',
                'national_id' => 'NAT123460',
                'date_of_birth' => '1970-12-01',
                'gender' => 'male',
                'address' => 'Admin Address, City',
                'institution_id' => $institution->id,
            ],
            [
                'name' => 'Super Admin User',
                'email' => 'super_admin@example.com',
                'role' => 'super_admin',
                'phone' => '+1234567895',
                'national_id' => 'NAT123461',
                'date_of_birth' => '1965-01-15',
                'gender' => 'female',
                'address' => 'Super Admin Address, City',
                'institution_id' => $institution->id,
            ],
        ];

        foreach ($usersData as $userData) {
            // Check if user already exists
            $existingUser = User::where('email', $userData['email'])->first();
            if ($existingUser) {
                $this->command->info('User already exists: ' . $userData['email']);
                continue;
            }

            // Add password
            $userData['password'] = Hash::make('password123');

            // Create user
            User::create($userData);
            $this->command->info('Created user: ' . $userData['email'] . ' (' . $userData['role'] . ')');
        }

        $this->command->info('All test users created successfully!');
        $this->command->info('Login credentials:');
        $this->command->info('Email: [role]@example.com');
        $this->command->info('Password: password123');
    }
}
