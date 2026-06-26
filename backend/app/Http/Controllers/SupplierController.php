<?php

namespace App\Http\Controllers;

use App\Models\Supplier;
use Illuminate\Http\Request;

class SupplierController extends Controller
{
    // ===========================
    // GET ALL SUPPLIERS
    // ===========================
    public function index()
    {
        return response()->json(Supplier::all(), 200);
    }

    // ===========================
    // CREATE SUPPLIER
    // ===========================
    public function store(Request $request)
    {
        $validated = $request->validate([
            'supplier_code' => 'required|string|max:50',
            'supplier_name' => 'required|string|max:255',
            'supplier_type' => 'nullable|string|max:100',
            'tax_id' => 'nullable|string|max:100',
            'payment_terms' => 'nullable|string|max:50',
            'currency_code' => 'nullable|string|max:10',
            'default_lead_time_days' => 'nullable|integer',
            'rating' => 'nullable|numeric',
            'status' => 'required|string|max:50',
        ]);

        $supplier = Supplier::create($validated);

        return response()->json([
            'message' => 'Supplier created successfully',
            'data' => $supplier
        ], 201);
    }

    // ===========================
    // GET SINGLE SUPPLIER
    // ===========================
    public function show($id)
    {
        $supplier = Supplier::find($id);

        if (!$supplier) {
            return response()->json([
                'message' => 'Supplier not found'
            ], 404);
        }

        return response()->json($supplier, 200);
    }

    // ===========================
    // UPDATE SUPPLIER
    // ===========================
    public function update(Request $request, $id)
    {
        $supplier = Supplier::find($id);

        if (!$supplier) {
            return response()->json([
                'message' => 'Supplier not found'
            ], 404);
        }

        $validated = $request->validate([
            'supplier_code' => 'required|string|max:50',
            'supplier_name' => 'required|string|max:255',
            'supplier_type' => 'nullable|string|max:100',
            'tax_id' => 'nullable|string|max:100',
            'payment_terms' => 'nullable|string|max:50',
            'currency_code' => 'nullable|string|max:10',
            'default_lead_time_days' => 'nullable|integer',
            'rating' => 'nullable|numeric',
            'status' => 'required|string|max:50',
        ]);

        $supplier->update($validated);

        return response()->json([
            'message' => 'Supplier updated successfully',
            'data' => $supplier
        ], 200);
    }

    // ===========================
    // DELETE SUPPLIER
    // ===========================
    public function destroy($id)
    {
        $supplier = Supplier::find($id);

        if (!$supplier) {
            return response()->json([
                'message' => 'Supplier not found'
            ], 404);
        }

        $supplier->delete();

        return response()->json([
            'message' => 'Supplier deleted successfully'
        ], 200);
    }
}