<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')
                  ->constrained()
                  ->cascadeOnDelete();

            $table->string('sku')->unique();                     // e.g. "LAZITO-AURORA-ROSA-M"
            $table->string('color');                              // "Rosa Rubor", "Lavanda Pálido"…
            $table->enum('size', ['mini', 'mediano', 'grande']);

            $table->unsignedInteger('price_override')->nullable()
                  ->comment('If set, overrides product.base_price (centavos)');
            $table->unsignedInteger('stock')->default(0);        // inventory count
            $table->boolean('is_active')->default(true);

            $table->timestamps();

            // Prevent duplicate color+size combos per product
            $table->unique(['product_id', 'color', 'size']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
