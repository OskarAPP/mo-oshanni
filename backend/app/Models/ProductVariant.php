<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $product_id
 * @property string $sku
 * @property string $color
 * @property string $size
 * @property int|null $price_override
 * @property int $stock
 * @property bool $is_active
 */
#[Fillable([
    'product_id', 'sku', 'color', 'size',
    'price_override', 'stock', 'is_active',
])]
class ProductVariant extends Model
{
    protected function casts(): array
    {
        return [
            'price_override' => 'integer',
            'stock'          => 'integer',
            'is_active'      => 'boolean',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
