<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::firstOrCreate(
            ['email' => 'admin@college.local'],
            [
                'name' => 'System Administrator',
                'phone' => '0123456789',
                'password' => '123!',
                'status' => 'active',
                'archive' => '1',
            ]
        );

        $admin->assignRole('Admin');
    }
}
