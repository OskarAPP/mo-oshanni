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
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="soft-card overflow-hidden p-3"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative h-44 overflow-hidden rounded-2xl">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 48vw, (max-width: 1280px) 30vw, 22vw"
            className="object-cover"
          />
          {product.isNew && (
            <span className="absolute left-2 top-2 soft-pill bg-[#dff4ed] px-2 py-1 text-xs font-semibold text-[#5b5161]">
              Nuevo
            </span>
          )}
        </div>
      </Link>
      <div className="pt-3">
        <Link href={`/product/${product.slug}`} className="font-heading text-sm font-bold text-[#5b5161]">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#6f6675]">{formatMXN(product.price)}</p>
          <button
            aria-label={`Añadir ${product.name} al carrito`}
            onClick={() => addToCart(product)}
            className="soft-pill bg-[#ffdccc] p-2 text-[#6f6675] transition hover:bg-[#f7cfbc]"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
