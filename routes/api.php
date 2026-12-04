<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\AssetController;
use App\Http\Controllers\Api\BorrowingController;
use App\Http\Controllers\Api\AuditLogController;



Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    })->middleware('auth:sanctum');

    Route::post('/logout', [AuthController::class, 'logout']);
    // Semua user yang login bisa melihat
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{category}', [CategoryController::class, 'show']);

    Route::get('/assets', [AssetController::class, 'index']);
    Route::get('/assets/{asset}', [AssetController::class, 'show']);

    // Khusus Admin
    Route::middleware('admin')->group(function () {
        Route::apiResource('categories', CategoryController::class)
            ->except(['index', 'show']);

        Route::apiResource('assets', AssetController::class)
            ->except(['index', 'show']);
    });
    Route::apiResource('borrowings', BorrowingController::class)
    ->only(['index', 'store', 'show']);
    Route::patch('/borrowings/{borrowing}/approve', [BorrowingController::class, 'approve'])
        ->middleware('admin');
    Route::patch('/borrowings/{borrowing}/reject', [BorrowingController::class, 'reject'])
        ->middleware('admin');
    Route::patch(
        '/borrowings/{borrowing}/return',
        [BorrowingController::class, 'requestReturn']
    );
    Route::patch(
        '/borrowings/{borrowing}/confirm-return',
        [BorrowingController::class, 'confirmReturn']
    )->middleware('admin');
    Route::get('/audit-logs', [AuditLogController::class, 'index'])
    ->middleware('admin');
});


