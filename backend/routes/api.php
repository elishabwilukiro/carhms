<?php

use App\Http\Controllers\Api\Academic\FacultyController;
use App\Http\Controllers\Api\Academic\StudentController;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Staff\TeacherController;
use App\Http\Controllers\Api\Staff\WardenController;
use App\Http\Controllers\Api\Staff\CashierController;
use App\Models\Academic\Faculty;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');


// Authentication routes
Route::prefix('v1')->group(function () {

    // Login
    Route::post('/login', [AuthController::class,'login']);

    // Authenticated user routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', [AuthController::class,'user']);
        Route::post('/logout', [AuthController::class,'logout']);
    });
});


// Admin Routes
Route::prefix('v1/admin')
    ->middleware(['auth:sanctum', 'role:Admin'])
    ->group(function () {

        Route::post('faculties/{id}/restore', [
            FacultyController::class,
            'restore'
        ]);

        Route::get('faculties/archived', function () {
            return response()->json([
                'success' => true,
                'data' => Faculty::onlyArchived()->paginate(15),
            ]);
        });

        // Faculty Management
        Route::apiResource('faculties', FacultyController::class);


});


// Teacher Routes
Route::prefix('v1/teacher')
    ->middleware(['auth:sanctum', 'role:Teacher'])
    ->group(function () {

        // Teacher Management
        Route::apiResource('teachers', TeacherController::class);

});


// Student Routes
Route::prefix('v1/student')
    ->middleware(['auth:sanctum', 'role:Student'])
    ->group(function () {

        // Student Management
        Route::apiResource('students', StudentController::class);

});


// Warden
Route::prefix('v1/warden')
    ->middleware(['auth:sanctum', 'role:Warden'])
    ->group(function () {
        Route::apiResource('wardens', WardenController::class);
});


// Cashier
Route::prefix('v1/cashier')
    ->middleware(['auth:sanctum', 'role:Cashier'])
    ->group(function () {
        Route::apiResource('cashiers', CashierController::class);
});