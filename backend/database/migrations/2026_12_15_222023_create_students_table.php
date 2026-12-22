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
        Schema::create('students', function (Blueprint $table) {
            $table->id();

            // Authentication account
            $table->foreignId('user_id')
                ->unique()
                ->constrained('users')
                ->restrictOnDelete();

            // Student identification
            $table->string('registration_number', 60)->unique();

            $table->string('admission_number', 60)
                ->nullable()
                ->unique();

            // Academic information
            $table->foreignId('department_id')
                ->constrained('departments')
                ->restrictOnDelete();

            $table->foreignId('academic_level_id')
                ->constrained('academic_levels')
                ->restrictOnDelete();

            // Programme will be linked when programmes
            // and programme migrations are implemented.
            $table->string('programme_code', 50)->nullable();

            $table->unsignedTinyInteger('year_of_study')
                ->default(1);

            // Personal information
            $table->string('gender', 20);

            $table->date('date_of_birth')->nullable();

            $table->string('nationality', 100)->nullable();

            $table->string('marital_status', 30)->nullable();

            $table->string('religion', 100)->nullable();

            // Contact information
            $table->string('phone', 30)->nullable();

            $table->string('email', 150)->nullable();

            $table->text('address')->nullable();

            // Admission information
            $table->date('admission_date');

            $table->string('admission_type', 50)
                ->default('new');

            $table->enum('status', [
                'active',
                'deferred',
                'graduated',
                'suspended',
                'discontinued',
                'transferred'
            ])->default('active');

            $table->boolean('archive')->default(1)->index();

            // Audit fields
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignId('updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index([
                'department_id',
                'academic_level_id',
                'status'
            ]);

            $table->index('admission_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
