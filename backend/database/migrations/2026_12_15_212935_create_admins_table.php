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
        Schema::create('admins', function (Blueprint $table) {
            $table->id();

            // Authentication account
            $table->foreignId('user_id')
                ->unique()
                ->constrained('users')
                ->restrictOnDelete();

            // Administrator identification
            $table->string('staff_number', 50)->unique();

            $table->string('designation', 150)
                ->default('System Administrator');

            $table->string('admin_level', 50)
                ->default('super_admin');

            $table->date('appointment_date')->nullable();

            // Personal information
            $table->string('gender', 20)->nullable();

            $table->date('date_of_birth')->nullable();

            $table->string('nationality', 100)->nullable();

            // Contact information
            $table->string('phone', 30)->nullable();

            $table->text('address')->nullable();

            $table->enum('status', [
                'active',
                'inactive'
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

            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};
