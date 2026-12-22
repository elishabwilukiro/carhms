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
        Schema::create('faculties', function (Blueprint $table) {
            // Primary key
            $table->id();

            // Faculty identification
            $table->string('faculty_code', 50)->unique();
            $table->string('faculty_name', 150)->unique();

            // Faculty information
            $table->string('dean_name', 150)->nullable();
            $table->string('email', 150)->nullable();
            $table->string('phone', 30)->nullable();
            $table->string('office_location', 150)->nullable();
            $table->text('description')->nullable();

            // Status
            $table->enum('status', [
                'active',
                'inactive',
            ])->default('active');

            $table->boolean('archive')->default(1)->index();

            // Audit information
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignId('updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Timestamps and soft deletion
            $table->timestamps();
            $table->softDeletes();

            // Indexes
            $table->index('status');
            $table->index('faculty_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('faculties');
    }
};
