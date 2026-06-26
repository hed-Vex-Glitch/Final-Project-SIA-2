<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
// Run the migrations.
    public function up(): void
{
    Schema::create('suppliers', function (Blueprint $table) {
        $table->id('supplier_id');
        $table->string('supplier_code', 20);
        $table->string('supplier_name', 200);
        $table->string('supplier_type', 30)->nullable();
        $table->string('tax_id', 50)->nullable();
        $table->string('payment_terms', 50)->nullable();
        $table->string('currency_code', 10)->nullable();
        $table->integer('default_lead_time_days')->nullable();
        $table->decimal('rating', 3, 2)->nullable();
        $table->string('status', 20);
        $table->timestamps();
    });
}

// Reverse the migrations.
    public function down(): void
    {
        Schema::dropIfExists('suppliers');
    }
};
