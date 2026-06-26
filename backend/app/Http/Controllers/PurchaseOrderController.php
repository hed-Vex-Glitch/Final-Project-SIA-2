<?php

namespace App\Http\Controllers;

use App\Models\PurchaseOrder;
use Illuminate\Http\Request;

class PurchaseOrderController extends Controller
{
    /* =========================
       GET ALL PURCHASE ORDERS
    ========================= */
    public function index()
    {
        $purchaseOrders = PurchaseOrder::with('supplier')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($purchaseOrders);
    }

    /* =========================
       STORE NEW PURCHASE ORDER
    ========================= */
    public function store(Request $request)
    {
        $request->validate([
            'supplier_id' => 'required|exists:suppliers,supplier_id',
            'order_date' => 'required|date',
            'expected_delivery_date' => 'nullable|date',
            'notes' => 'nullable|string'
        ]);

        $po = new PurchaseOrder();

        // AUTO PO NUMBER
        $lastId = PurchaseOrder::max('id') + 1;
        $po->po_number = 'PO-' . str_pad($lastId, 5, '0', STR_PAD_LEFT);

        $po->supplier_id = $request->supplier_id;
        $po->order_date = $request->order_date;
        $po->expected_delivery_date = $request->expected_delivery_date;
        $po->notes = $request->notes;
        $po->status = 'Pending';

        $po->save();

        return response()->json([
            'message' => 'Purchase Order created successfully',
            'data' => $po
        ]);
    }

    /* =========================
       SHOW SINGLE PO
    ========================= */
    public function show($id)
    {
        $po = PurchaseOrder::with('supplier')->find($id);

        if (!$po) {
            return response()->json([
                'message' => 'Not found'
            ], 404);
        }

        return response()->json($po);
    }

    /* =========================
       UPDATE PURCHASE ORDER (FIXED)
    ========================= */
    public function update(Request $request, $id)
    {
        $po = PurchaseOrder::find($id);

        if (!$po) {
            return response()->json([
                'message' => 'Purchase Order not found'
            ], 404);
        }

        $request->validate([
            'supplier_id' => 'sometimes|exists:suppliers,supplier_id',
            'order_date' => 'sometimes|date',
            'expected_delivery_date' => 'nullable|date',
            'notes' => 'nullable|string',
            'status' => 'sometimes|in:Pending,Approved,Rejected,Completed'
        ]);

        if ($request->has('supplier_id')) {
            $po->supplier_id = $request->supplier_id;
        }

        if ($request->has('order_date')) {
            $po->order_date = $request->order_date;
        }

        if ($request->has('expected_delivery_date')) {
            $po->expected_delivery_date = $request->expected_delivery_date;
        }

        if ($request->has('notes')) {
            $po->notes = $request->notes;
        }

        if ($request->has('status')) {
            $po->status = $request->status;
        }

        $po->save();

        return response()->json([
            'message' => 'Purchase Order updated successfully',
            'data' => $po
        ]);
    }

    /* =========================
       DELETE PURCHASE ORDER
    ========================= */
    public function destroy($id)
    {
        $po = PurchaseOrder::find($id);

        if (!$po) {
            return response()->json([
                'message' => 'Not found'
            ], 404);
        }

        $po->delete();

        return response()->json([
            'message' => 'Purchase Order deleted successfully'
        ]);
    }
}