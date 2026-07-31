<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property int $category_id
 * @property string $slug
 * @property string $name
 * @property string $description
 * @property int $base_price
 * @property string $material
 * @property string $occasion
 * @property bool $is_new
 * @property bool $is_active
 * @property \App\Models\Category|null $category
 * @property \Illuminate\Database\Eloquent\Collection<int, \App\Models\ProductVariant> $variants
 * @property \Illuminate\Database\Eloquent\Collection<int, \App\Models\ProductImage> $images
 */
#[Fillable([
    'category_id', 'slug', 'name', 'description',
    'base_price', 'material', 'occasion', 'is_new', 'is_active',
])]
class Product extends Model
{
    use SoftDeletes;

    protected function casts(): array
    {
        return [
            'base_price' => 'integer',
            'is_new'     => 'boolean',
            'is_active'  => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class);
    }

    /** Helper: primary image path */
    public function getPrimaryImageAttribute(): ?string
    {
        return $this->images->sortBy('sort_order')->first()?->path;
    }

    /** Helper: price in pesos */
    public function getPricePesosAttribute(): float
    {
        return $this->base_price / 100;
    }
}
