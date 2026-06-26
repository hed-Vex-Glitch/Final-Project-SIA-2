<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\PurchaseOrderController;

// ================= DASHBOARD =================
Route::get('/dashboard', [DashboardController::class, 'index']);

// ================= SUPPLIERS =================
Route::get('/suppliers', [SupplierController::class, 'index']);
Route::post('/suppliers', [SupplierController::class, 'store']);
Route::get('/suppliers/{id}', [SupplierController::class, 'show']);
Route::put('/suppliers/{id}', [SupplierController::class, 'update']);
Route::delete('/suppliers/{id}', [SupplierController::class, 'destroy']);

// ================= PURCHASE ORDERS =================
Route::get('/purchase-orders', [PurchaseOrderController::class, 'index']);
Route::post('/purchase-orders', [PurchaseOrderController::class, 'store']);
Route::get('/purchase-orders/{id}', [PurchaseOrderController::class, 'show']);
Route::put('/purchase-orders/{id}', [PurchaseOrderController::class, 'update']);
Route::delete('/purchase-orders/{id}', [PurchaseOrderController::class, 'destroy']);