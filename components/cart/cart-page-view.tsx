"use client";

import Image from "next/image";
import Link from "next/link";
import { MinusIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useCart } from "@/components/cart/cart-context";
import { formatMXN } from "@/lib/format";

export function CartPageView() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="soft-card mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[#5b5161]">Tu carrito está vacío</h1>
        <p className="mt-2 text-[#857d8e]">Explora el catálogo para encontrar tu siguiente lazito favorito.</p>
        <Link
          href="/shop"
          className="mt-5 inline-block soft-pill bg-[#ffdccc] px-5 py-3 font-semibold text-[#5b5161]"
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
          <article key={item.id} className="soft-card flex gap-3 p-3">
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
              <p className="font-heading text-lg font-bold text-[#5b5161]">{item.product.name}</p>
              <p className="text-sm text-[#857d8e]">
                {item.selectedColor} · {item.selectedSize}
              </p>
              <p className="mt-1 font-semibold text-[#6f6675]">{formatMXN(item.product.price)}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="soft-pill bg-[#fff6f2] p-1.5"
                >
                  <MinusIcon className="h-4 w-4 text-[#6f6675]" />
                </button>
                <span className="text-sm font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="soft-pill bg-[#fff6f2] p-1.5"
                >
                  <PlusIcon className="h-4 w-4 text-[#6f6675]" />
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-auto soft-pill bg-[#ffe7ef] p-1.5"
                >
                  <TrashIcon className="h-4 w-4 text-[#9d6f73]" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <aside className="soft-card h-fit p-5">
        <h2 className="font-heading text-xl font-bold text-[#5b5161]">Resumen</h2>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[#857d8e]">Subtotal</span>
          <span className="font-bold text-[#5b5161]">{formatMXN(subtotal)}</span>
        </div>
        <button className="mt-5 w-full soft-pill bg-[#d9a8a0] px-4 py-3 font-semibold text-white">
          Proceder al Pago
        </button>
      </aside>
    </section>
  );
}
