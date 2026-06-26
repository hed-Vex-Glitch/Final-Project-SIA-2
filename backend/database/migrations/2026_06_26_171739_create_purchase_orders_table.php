<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
// Run the migrations.
    public function up(): void
    {
        Schema::create('purchase_orders', function (Blueprint $table) {
            $table->id();

            // PO number (human-readable)
            $table->string('po_number')->unique();

            // Foreign key to suppliers (IMPORTANT: matches supplier_id PK)
            $table->unsignedBigInteger('supplier_id');

            $table->foreign('supplier_id')
                  ->references('supplier_id')
                  ->on('suppliers')
                  ->onDelete('cascade');

            // Order details
            $table->date('order_date');
            $table->date('expected_delivery_date')->nullable();

            // Status workflow
            $table->string('status', 20)->default('pending');

            // Optional notes
            $table->text('notes')->nullable();

            // Future: user/admin who created the PO
            $table->unsignedBigInteger('created_by')->nullable();

            $table->timestamps();
        });
    }

// Reverse the migrations.
    public function down(): void
    {
        Schema::dropIfExists('purchase_orders');
    }
};