<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Application_data;
use App\Models\Application_document;
use App\Models\Application_history;
use App\Models\Audit_log;
use App\Models\Institution;
use App\Models\Location;
use App\Models\Service;
use App\Models\Service_category;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class ApplicationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample institutions
        $institutions = [
            [
                'name' => 'Ministry of Interior',
                'address' => '123 Government Street, Bucharest',
                'phone' => '+40 21 123 4567',
                'email' => 'info@interior.gov.ro',
            ],
            [
                'name' => 'Ministry of Education',
                'address' => '456 Education Avenue, Bucharest',
                'phone' => '+40 21 234 5678',
                'email' => 'info@education.gov.ro',
            ],
            [
                'name' => 'Ministry of Health',
                'address' => '789 Health Boulevard, Bucharest',
                'phone' => '+40 21 345 6789',
                'email' => 'info@health.gov.ro',
            ],
        ];

        foreach ($institutions as $institutionData) {
            Institution::create($institutionData);
        }

        // Create sample locations
        $locations = [
            ['name' => 'Bucharest Sector 1', 'institution_id' => 1],
            ['name' => 'Bucharest Sector 2', 'institution_id' => 1],
            ['name' => 'Bucharest Sector 3', 'institution_id' => 1],
            ['name' => 'Bucharest Sector 4', 'institution_id' => 2],
            ['name' => 'Bucharest Sector 5', 'institution_id' => 2],
            ['name' => 'Bucharest Sector 6', 'institution_id' => 3],
        ];

        foreach ($locations as $locationData) {
            Location::create($locationData);
        }

        // Create service categories
        $categories = [
            ['name' => 'Identity Documents', 'description' => 'Passport, ID card, and other identity documents', 'photo' => null],
            ['name' => 'Education Services', 'description' => 'Educational certificates and diplomas', 'photo' => null],
            ['name' => 'Health Services', 'description' => 'Medical certificates and health-related documents', 'photo' => null],
            ['name' => 'Business Licenses', 'description' => 'Business registration and licensing', 'photo' => null],
            ['name' => 'Vehicle Services', 'description' => 'Vehicle registration and permits', 'photo' => null],
        ];

        foreach ($categories as $categoryData) {
            Service_category::create($categoryData);
        }

        // Create services
        $services = [
            [
                'title' => 'Passport Application',
                'description' => 'Apply for a new passport or renew existing one',
                'code' => 'PAS001',
                'service_category_id' => 1,
                'institution_id' => 1,
                'location_id' => 1,
                'price' => 150.00,
                'processing_time_days' => 30,
                'is_active' => true,
            ],
            [
                'title' => 'ID Card Replacement',
                'description' => 'Replace lost or damaged ID card',
                'code' => 'IDC001',
                'service_category_id' => 1,
                'institution_id' => 1,
                'location_id' => 2,
                'price' => 50.00,
                'processing_time_days' => 15,
                'is_active' => true,
            ],
            [
                'title' => 'Birth Certificate',
                'description' => 'Request birth certificate copy',
                'code' => 'BIR001',
                'service_category_id' => 2,
                'institution_id' => 2,
                'location_id' => 4,
                'price' => 25.00,
                'processing_time_days' => 7,
                'is_active' => true,
            ],
            [
                'title' => 'Medical Certificate',
                'description' => 'Request medical fitness certificate',
                'code' => 'MED001',
                'service_category_id' => 3,
                'institution_id' => 3,
                'location_id' => 6,
                'price' => 75.00,
                'processing_time_days' => 10,
                'is_active' => true,
            ],
            [
                'title' => 'Business License',
                'description' => 'Apply for new business license',
                'code' => 'BUS001',
                'service_category_id' => 4,
                'institution_id' => 1,
                'location_id' => 3,
                'price' => 200.00,
                'processing_time_days' => 45,
                'is_active' => true,
            ],
            [
                'title' => 'Driving License',
                'description' => 'Apply for driving license',
                'code' => 'DRV001',
                'service_category_id' => 5,
                'institution_id' => 1,
                'location_id' => 1,
                'price' => 100.00,
                'processing_time_days' => 20,
                'is_active' => true,
            ],
        ];

        foreach ($services as $serviceData) {
            Service::create($serviceData);
        }

        // Create users with different roles
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@gov.ro',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'phone' => '+40 21 123 4567',
                'address' => '123 Admin Street, Bucharest',
                'date_of_birth' => '1980-01-01',
                'gender' => 'male',
                'national_id' => '1800101000001',
                'institution_id' => 1,
            ],
            [
                'name' => 'John Officer',
                'email' => 'john.officer@gov.ro',
                'password' => Hash::make('password'),
                'role' => 'officer',
                'phone' => '+40 21 234 5678',
                'address' => '456 Officer Street, Bucharest',
                'date_of_birth' => '1985-05-15',
                'gender' => 'male',
                'national_id' => '1850515000001',
                'institution_id' => 1,
            ],
            [
                'name' => 'Maria Officer',
                'email' => 'maria.officer@gov.ro',
                'password' => Hash::make('password'),
                'role' => 'officer',
                'phone' => '+40 21 345 6789',
                'address' => '789 Officer Street, Bucharest',
                'date_of_birth' => '1987-08-20',
                'gender' => 'female',
                'national_id' => '1870820000001',
                'institution_id' => 2,
            ],
            [
                'name' => 'Alex Citizen',
                'email' => 'alex.citizen@email.com',
                'password' => Hash::make('password'),
                'role' => 'citizen',
                'phone' => '+40 721 123 456',
                'address' => '123 Citizen Street, Bucharest',
                'date_of_birth' => '1990-03-10',
                'gender' => 'male',
                'national_id' => '1900310000001',
                'institution_id' => null,
            ],
            [
                'name' => 'Elena Citizen',
                'email' => 'elena.citizen@email.com',
                'password' => Hash::make('password'),
                'role' => 'citizen',
                'phone' => '+40 722 234 567',
                'address' => '456 Citizen Street, Bucharest',
                'date_of_birth' => '1988-07-25',
                'gender' => 'female',
                'national_id' => '1880725000001',
                'institution_id' => null,
            ],
            [
                'name' => 'George Citizen',
                'email' => 'george.citizen@email.com',
                'password' => Hash::make('password'),
                'role' => 'citizen',
                'phone' => '+40 723 345 678',
                'address' => '789 Citizen Street, Bucharest',
                'date_of_birth' => '1992-11-30',
                'gender' => 'male',
                'national_id' => '1921130000001',
                'institution_id' => null,
            ],
            [
                'name' => 'Ana Citizen',
                'email' => 'ana.citizen@email.com',
                'password' => Hash::make('password'),
                'role' => 'citizen',
                'phone' => '+40 724 456 789',
                'address' => '321 Citizen Street, Bucharest',
                'date_of_birth' => '1986-12-05',
                'gender' => 'female',
                'national_id' => '1861205000001',
                'institution_id' => null,
            ],
            [
                'name' => 'Mihai Citizen',
                'email' => 'mihai.citizen@email.com',
                'password' => Hash::make('password'),
                'role' => 'citizen',
                'phone' => '+40 725 567 890',
                'address' => '654 Citizen Street, Bucharest',
                'date_of_birth' => '1995-04-18',
                'gender' => 'male',
                'national_id' => '1950418000001',
                'institution_id' => null,
            ],
        ];

        foreach ($users as $userData) {
            User::create($userData);
        }

        // Create sample applications
        $applications = [
            [
                'application_number' => 'PAS001-20250101-ABC123',
                'service_id' => 1,
                'applicant_user_id' => 4, // Alex Citizen
                'location_id' => 1,
                'institution_id' => 1,
                'assigned_to_user_id' => 2, // John Officer
                'status' => 'in_review',
                'processing_notes' => 'Application under review. Documents verified.',
                'submitted_at' => now()->subDays(5),
                'created_at' => now()->subDays(5),
                'updated_at' => now()->subDays(2),
            ],
            [
                'application_number' => 'IDC001-20250102-DEF456',
                'service_id' => 2,
                'applicant_user_id' => 5, // Elena Citizen
                'location_id' => 2,
                'institution_id' => 1,
                'assigned_to_user_id' => 2, // John Officer
                'status' => 'approved',
                'processing_notes' => 'ID card replacement approved. Ready for pickup.',
                'submitted_at' => now()->subDays(10),
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(1),
            ],
            [
                'application_number' => 'BIR001-20250103-GHI789',
                'service_id' => 3,
                'applicant_user_id' => 6, // George Citizen
                'location_id' => 4,
                'institution_id' => 2,
                'assigned_to_user_id' => 3, // Maria Officer
                'status' => 'pending',
                'processing_notes' => null,
                'submitted_at' => now()->subDays(1),
                'created_at' => now()->subDays(1),
                'updated_at' => now()->subDays(1),
            ],
            [
                'application_number' => 'MED001-20250104-JKL012',
                'service_id' => 4,
                'applicant_user_id' => 7, // Ana Citizen
                'location_id' => 6,
                'institution_id' => 3,
                'assigned_to_user_id' => null,
                'status' => 'pending',
                'processing_notes' => null,
                'submitted_at' => now()->subHours(12),
                'created_at' => now()->subHours(12),
                'updated_at' => now()->subHours(12),
            ],
            [
                'application_number' => 'BUS001-20250105-MNO345',
                'service_id' => 5,
                'applicant_user_id' => 8, // Mihai Citizen
                'location_id' => 3,
                'institution_id' => 1,
                'assigned_to_user_id' => 2, // John Officer
                'status' => 'rejected',
                'processing_notes' => 'Application rejected due to incomplete documentation. Missing business plan.',
                'submitted_at' => now()->subDays(7),
                'created_at' => now()->subDays(7),
                'updated_at' => now()->subDays(3),
            ],
            [
                'application_number' => 'DRV001-20250106-PQR678',
                'service_id' => 6,
                'applicant_user_id' => 4, // Alex Citizen
                'location_id' => 1,
                'institution_id' => 1,
                'assigned_to_user_id' => null,
                'status' => 'completed',
                'processing_notes' => 'Driving license issued successfully.',
                'submitted_at' => now()->subDays(25),
                'created_at' => now()->subDays(25),
                'updated_at' => now()->subDays(5),
            ],
            [
                'application_number' => 'PAS001-20250107-STU901',
                'service_id' => 1,
                'applicant_user_id' => 5, // Elena Citizen
                'location_id' => 1,
                'institution_id' => 1,
                'assigned_to_user_id' => 2, // John Officer
                'status' => 'in_review',
                'processing_notes' => 'Waiting for additional verification documents.',
                'submitted_at' => now()->subDays(3),
                'created_at' => now()->subDays(3),
                'updated_at' => now()->subHours(6),
            ],
            [
                'application_number' => 'IDC001-20250108-VWX234',
                'service_id' => 2,
                'applicant_user_id' => 6, // George Citizen
                'location_id' => 2,
                'institution_id' => 1,
                'assigned_to_user_id' => null,
                'status' => 'pending',
                'processing_notes' => null,
                'submitted_at' => now()->subHours(2),
                'created_at' => now()->subHours(2),
                'updated_at' => now()->subHours(2),
            ],
        ];

        foreach ($applications as $applicationData) {
            Application::create($applicationData);
        }

        // Create application history entries
        $histories = [
            [
                'application_id' => 1,
                'user_id' => 4,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
                'created_at' => now()->subDays(5),
            ],
            [
                'application_id' => 1,
                'user_id' => 2,
                'action' => 'assigned',
                'payload' => json_encode(['assigned_to' => 2]),
                'created_at' => now()->subDays(4),
            ],
            [
                'application_id' => 1,
                'user_id' => 2,
                'action' => 'status_changed',
                'payload' => json_encode(['old_status' => 'pending', 'new_status' => 'in_review']),
                'created_at' => now()->subDays(2),
            ],
            [
                'application_id' => 2,
                'user_id' => 5,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
                'created_at' => now()->subDays(10),
            ],
            [
                'application_id' => 2,
                'user_id' => 2,
                'action' => 'status_changed',
                'payload' => json_encode(['old_status' => 'pending', 'new_status' => 'approved']),
                'created_at' => now()->subDays(1),
            ],
            [
                'application_id' => 3,
                'user_id' => 6,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
                'created_at' => now()->subDays(1),
            ],
            [
                'application_id' => 4,
                'user_id' => 7,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
                'created_at' => now()->subHours(12),
            ],
            [
                'application_id' => 5,
                'user_id' => 8,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
                'created_at' => now()->subDays(7),
            ],
            [
                'application_id' => 5,
                'user_id' => 2,
                'action' => 'status_changed',
                'payload' => json_encode(['old_status' => 'pending', 'new_status' => 'rejected', 'notes' => 'Incomplete documentation']),
                'created_at' => now()->subDays(3),
            ],
        ];

        foreach ($histories as $historyData) {
            Application_history::create($historyData);
        }

        // Create sample audit logs
        $auditLogs = [
            [
                'user_id' => 2,
                'action' => 'application_status_updated',
                'meta' => [
                    'application_id' => 1,
                    'application_number' => 'PAS001-20250101-ABC123',
                    'old_status' => 'pending',
                    'new_status' => 'in_review',
                ],
                'created_at' => now()->subDays(2),
            ],
            [
                'user_id' => 2,
                'action' => 'application_assigned',
                'meta' => [
                    'application_id' => 1,
                    'application_number' => 'PAS001-20250101-ABC123',
                    'assigned_to_user_id' => 2,
                ],
                'created_at' => now()->subDays(4),
            ],
            [
                'user_id' => 1,
                'action' => 'bulk_application_update',
                'meta' => [
                    'application_ids' => [2, 3],
                    'action' => 'status_update',
                    'status' => 'approved',
                    'updated_count' => 2,
                ],
                'created_at' => now()->subDays(1),
            ],
        ];

        foreach ($auditLogs as $auditData) {
            Audit_log::create($auditData);
        }

        $this->command->info('Sample data seeded successfully!');
        $this->command->info('Created:');
        $this->command->info('- 3 institutions');
        $this->command->info('- 6 locations');
        $this->command->info('- 5 service categories');
        $this->command->info('- 6 services');
        $this->command->info('- 8 users (1 admin, 2 officers, 5 citizens)');
        $this->command->info('- 8 applications with various statuses');
        $this->command->info('- Application history and audit logs');
    }
}
