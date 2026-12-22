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
        Schema::create('cashiers', function (Blueprint $table) {
            $table->id();
            // Link cashier profile to system user.
            $table->foreignId('user_id')
                ->unique()
                ->constrained('users')
                ->restrictOnDelete();

            $table->string('staff_number', 50)->unique();

            $table->string('designation', 100)->nullable();

            $table->enum('employment_type', [
                'permanent',
                'contract',
                'temporary',
            ])->default('permanent');

            $table->date('employment_date')->nullable();

            $table->enum('gender', [
                'male',
                'female',
                'other',
            ])->nullable();

            $table->date('date_of_birth')->nullable();

            $table->string('nationality', 100)->nullable();

            $table->string('phone', 30)->nullable();

            $table->string('address', 255)->nullable();

            $table->enum('status', [
                'active',
                'inactive',
                'suspended',
            ])->default('active');

            // 1 = Active, 0 = Archived
            $table->boolean('archive')->default(1)->index();

            // Audit tracking
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignId('updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();

            $table->index('staff_number');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cashiers');
    }
};
