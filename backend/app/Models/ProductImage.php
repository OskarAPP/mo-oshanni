<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $product_id
 * @property int|null $variant_id
 * @property string $path
 * @property string|null $alt
 * @property int $sort_order
 * @property bool $is_primary
 */
#[Fillable([
    'product_id', 'variant_id', 'path', 'alt', 'sort_order', 'is_primary',
])]
class ProductImage extends Model
{
    protected function casts(): array
    {
        return [
            'sort_order'  => 'integer',
            'is_primary'  => 'boolean',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class, 'variant_id');
    }
}
