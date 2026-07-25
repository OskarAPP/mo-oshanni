<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');                              // "Clips", "Diademas", "Sets"
            $table->string('slug')->unique();                    // URL-safe key for routing
            $table->string('type')                               // maps to frontend Product.type
                  ->comment('clip | diadema | set');
            $table->string('image')->nullable();                 // category banner/thumbnail URL
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
