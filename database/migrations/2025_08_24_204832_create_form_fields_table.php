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
        Schema::create('form_fields', function (Blueprint $table) {
            $table->id();
             $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
    $table->string('label');
    $table->enum('type', ['text','textarea','number','date','select','file','boolean']);
    $table->json('options')->nullable();
    $table->json('validation_rules')->nullable();
    $table->boolean('required')->default(true);
    $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('form_fields');
    }
};
