<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                  ->constrained()
                  ->cascadeOnDelete();

            $table->string('slug')->unique();                    // URL key (/product/:slug)
            $table->string('name');
            $table->text('description');
            $table->unsignedInteger('base_price')                // stored in CENTAVOS (MXN × 100)
                  ->comment('Price in centavos, e.g. 26900 = $269.00 MXN');
            $table->string('material');                          // "Satín italiano", "Lino premium"…

            $table->enum('occasion', ['diario', 'fiesta', 'ceremonia'])
                  ->default('diario');

            $table->boolean('is_new')->default(false);           // "Nuevo" badge
            $table->boolean('is_active')->default(true);         // soft visibility toggle

            $table->timestamps();
            $table->softDeletes();                               // archive instead of hard-delete

            $table->index('occasion');
            $table->index('is_new');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
