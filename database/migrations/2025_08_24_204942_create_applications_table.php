<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
             $table->string('application_number')->unique();
    $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
    $table->foreignId('applicant_user_id')->constrained('users')->cascadeOnDelete();
    $table->foreignId('location_id')->nullable()->constrained('locations')->nullOnDelete();
    $table->foreignId('institution_id')->nullable()->constrained('institutions')->nullOnDelete();
    $table->enum('status', ['pending','in_review','approved','rejected','completed'])->default('pending');
    $table->timestamps();
    $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
