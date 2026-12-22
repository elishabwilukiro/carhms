<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();


         $modules = [
            'users',
            'roles',
            'permissions',
            'departments',
            'faculties',
            'academic-years',
            'semesters',
            'programmes',
            'courses',
            'subjects',
            'students',
            'teachers',
            'attendance',
            'examinations',
            'results',
            'hostels',
            'rooms',
            'allocations',
            'fees',
            'invoices',
            'payments',
            'receipts',
            'reports',
            'settings',
            'audit-logs',
        ];

        $actions = [
            'view',
            'create',
            'update',
            'delete',
            'export',
            'approve',
        ];

        foreach ($modules as $module) {
            foreach ($actions as $action) {
                Permission::firstOrCreate([
                    'name' => "{$module}.{$action}",
                    'guard_name' => 'web',
                ]);
            }
        }

        $admin = Role::firstOrCreate([
            'name' => 'Admin',
            'guard_name' => 'web',
        ]);

        $teacher = Role::firstOrCreate([
            'name' => 'Teacher',
            'guard_name' => 'web',
        ]);

        $student = Role::firstOrCreate([
            'name' => 'Student',
            'guard_name' => 'web',
        ]);

        $warden = Role::firstOrCreate([
            'name' => 'Warden',
            'guard_name' => 'web',
        ]);

        $cashier = Role::firstOrCreate([
            'name' => 'Cashier',
            'guard_name' => 'web',
        ]);

        $admin->syncPermissions(
            Permission::all()
        );

        $teacher->syncPermissions([
            'students.view',
            'attendance.view',
            'attendance.create',
            'attendance.update',
            'examinations.view',
            'results.view',
            'results.create',
            'results.update',
        ]);

        $student->syncPermissions([
            'students.view',
            'attendance.view',
            'results.view',
            'hostels.view',
            'fees.view',
            'invoices.view',
            'payments.view',
            'receipts.view',
        ]);

        $warden->syncPermissions([
            'students.view',
            'hostels.view',
            'hostels.create',
            'hostels.update',
            'rooms.view',
            'rooms.create',
            'rooms.update',
            'allocations.view',
            'allocations.create',
            'allocations.update',
        ]);

        $cashier->syncPermissions([
            'fees.view',
            'invoices.view',
            'invoices.create',
            'payments.view',
            'payments.create',
            'receipts.view',
            'receipts.create',
            'reports.view',
        ]);

        app(PermissionRegistrar::class)->forgetCachedPermissions();

    }
}
