<?php

namespace App\Http\Controllers;

use App\Models\Supplier;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([

            "totalSuppliers" => Supplier::count(),

            "activeSuppliers" =>
                Supplier::where('status','Active')->count(),

            "pendingSuppliers" =>
                Supplier::where('status','Pending')->count(),

            "blacklistedSuppliers" =>
                Supplier::where('status','Blacklisted')->count(),

            "recentSuppliers" =>
                Supplier::latest()
                ->take(5)
                ->get()

        ]);
    }
}