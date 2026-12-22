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
        Schema::create('wardens', function (Blueprint $table) {
            $table->id();

            // Authentication account
            $table->foreignId('user_id')
                ->unique()
                ->constrained('users')
                ->restrictOnDelete();

            // Employment information
            $table->string('staff_number', 50)->unique();
            $table->string('designation', 100)->nullable();
            $table->date('employment_date')->nullable();

            // Personal information
            $table->string('gender', 20)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('nationality', 100)->nullable();

            // Contact information
            $table->string('phone', 30)->nullable();
            $table->text('address')->nullable();

            // Hostel assignment will be linked to
            // hostels when the Hostel module is implemented.
            $table->string('responsibility', 150)->nullable();

            $table->enum('status', [
                'active',
                'inactive',
                'on_leave',
                'terminated'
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
        Schema::dropIfExists('wardens');
    }
};
