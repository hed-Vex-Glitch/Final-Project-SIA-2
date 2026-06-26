<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    use HasFactory;

    protected $primaryKey = 'supplier_id';

    protected $fillable = [
        'supplier_code',
        'supplier_name',
        'supplier_type',
        'tax_id',
        'payment_terms',
        'currency_code',
        'default_lead_time_days',
        'rating',
        'status'
    ];
}