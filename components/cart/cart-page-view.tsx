"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MinusIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useCart } from "@/components/cart/cart-context";
import { formatMXN } from "@/lib/format";

export function CartPageView() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="glass-card mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[#3b2e4a]">
          Tu carrito está vacío
        </h1>
        <p className="mt-2 text-[#9689a4]">
          Explora el catálogo para encontrar tu siguiente lazito favorito.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-[#ec4899] px-5 py-3 font-semibold text-white transition hover:bg-[#db2777]"
        >
          Ir a comprar
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-6 md:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="glass-card flex gap-3 p-3">
            <div className="relative h-24 w-24 overflow-hidden rounded-2xl">
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="font-heading text-lg font-bold text-[#3b2e4a]">{item.product.name}</p>
              <p className="text-sm text-[#9689a4]">
                {item.selectedColor} · {item.selectedSize}
              </p>
              <p className="mt-1 font-semibold text-[#6b5b7b]">
                {formatMXN(item.product.price)}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="rounded-full bg-[#ede9fe] p-1.5"
                >
                  <MinusIcon className="h-4 w-4 text-[#6b5b7b]" />
                </motion.button>
                <span className="text-sm font-semibold text-[#3b2e4a]">{item.quantity}</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="rounded-full bg-[#ede9fe] p-1.5"
                >
                  <PlusIcon className="h-4 w-4 text-[#6b5b7b]" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeFromCart(item.id)}
                  className="ml-auto rounded-full bg-[#fce7f3] p-1.5"
                >
                  <TrashIcon className="h-4 w-4 text-[#ec4899]" />
                </motion.button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <aside className="glass-card h-fit p-5">
        <h2 className="font-heading text-xl font-bold text-[#3b2e4a]">Resumen</h2>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[#9689a4]">Subtotal</span>
          <span className="font-bold text-[#3b2e4a]">{formatMXN(subtotal)}</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="mt-5 w-full rounded-full bg-[#ec4899] px-4 py-3 font-semibold text-white transition hover:bg-[#db2777]"
        >
          Proceder al Pago
        </motion.button>
      </aside>
    </section>
  );
}
