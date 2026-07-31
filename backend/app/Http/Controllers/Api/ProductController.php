<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    /**
     * GET /api/products
     * Returns full product catalog formatted for Next.js frontend
     */
    public function index(): JsonResponse
    {
        $products = Product::with(['category', 'variants', 'images'])
            ->where('is_active', true)
            ->get();

        $formatted = $products->map(fn ($p) => $this->formatProduct($p));

        return response()->json($formatted);
    }

    /**
     * GET /api/products/{slug}
     * Returns a single product by slug
     */
    public function show(string $slug): JsonResponse
    {
        $product = Product::with(['category', 'variants', 'images'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->first();

        if (!$product) {
            return response()->json(['message' => 'Producto no encontrado'], 404);
        }

        return response()->json($this->formatProduct($product));
    }

    /**
     * GET /api/categories
     */
    public function categories(): JsonResponse
    {
        $categories = Category::orderBy('sort_order', 'asc')->get();
        return response()->json($categories);
    }

    /**
     * Helper to transform Eloquent model into Next.js Product schema
     */
    private function formatProduct(Product $p): array
    {
        /** @var Product $p */
        $colors = $p->variants
            ->where('is_active', true)
            ->pluck('color')
            ->unique()
            ->values()
            ->toArray();

        /** @var \App\Models\ProductVariant|null $firstVariant */
        $firstVariant = $p->variants->first();

        $images = $p->images
            ->sortBy('sort_order')
            ->pluck('path')
            ->values()
            ->toArray();

        $categoryName = $p->category ? (string) $p->category->name : 'Accesorios';
        $categoryType = $p->category ? (string) $p->category->type : 'clip';
        $sizeName = $firstVariant ? (string) $firstVariant->size : 'mediano';

        return [
            'slug'        => (string) $p->slug,
            'name'        => (string) $p->name,
            'price'       => (int) round($p->base_price / 100),
            'category'    => $categoryName,
            'type'        => $categoryType,
            'colors'      => !empty($colors) ? $colors : ['Único'],
            'material'    => (string) $p->material,
            'size'        => $sizeName,
            'occasion'    => (string) $p->occasion,
            'description' => (string) $p->description,
            'isNew'       => (bool) $p->is_new,
            'images'      => !empty($images) ? $images : ['/placeholder.jpg'],
        ];
    }
}
