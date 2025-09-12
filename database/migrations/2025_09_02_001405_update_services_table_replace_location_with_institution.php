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
        Schema::table('services', function (Blueprint $table) {
            // Drop the location_id column
            $table->dropForeign(['location_id']);
            $table->dropColumn('location_id');

            // Add the institution_id column
            $table->foreignId('institution_id')->nullable()->constrained('institutions')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            // Drop the institution_id column
            $table->dropForeign(['institution_id']);
            $table->dropColumn('institution_id');

            // Add back the location_id column
            $table->foreignId('location_id')->nullable()->constrained('locations')->nullOnDelete();
        });
    }
};
