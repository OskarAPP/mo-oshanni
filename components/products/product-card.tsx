"use client";

import { PlusIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog-data";
import { formatMXN } from "@/lib/format";
import { useCart } from "@/components/cart/cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.article
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="glass-card overflow-hidden p-3"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative h-44 overflow-hidden rounded-2xl">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 48vw, (max-width: 1280px) 30vw, 22vw"
            quality={75}
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWRlOWZlIi8+PC9zdmc+"
            className="object-cover"
          />
          {product.isNew && (
            <span className="absolute left-2 top-2 rounded-full bg-[#ede9fe] px-2 py-1 text-xs font-semibold text-[#7c3aed]">
              Nuevo
            </span>
          )}
        </div>
      </Link>
      <div className="pt-3">
        <Link
          href={`/product/${product.slug}`}
          className="font-heading text-sm font-bold text-[#3b2e4a]"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#6b5b7b]">{formatMXN(product.price)}</p>
          <motion.button
            whileTap={{ scale: 0.9 }}
            aria-label={`Añadir ${product.name} al carrito`}
            onClick={() => addToCart(product)}
            className="rounded-full bg-[#ec4899] p-2 text-white transition hover:bg-[#db2777]"
          >
            <PlusIcon className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
