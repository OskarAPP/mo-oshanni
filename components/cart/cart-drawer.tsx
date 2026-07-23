"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { PlusIcon, MinusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useCart } from "@/components/cart/cart-context";
import { formatMXN } from "@/lib/format";

export function CartDrawer() {
  const { isCartOpen, closeCart, items, subtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.button
            className="fixed inset-0 z-40 bg-[#4b4453]/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-label="Cerrar carrito"
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white p-5 shadow-2xl"
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ duration: 0.34, ease: "easeOut" }}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#5b5161]">Tu carrito</h2>
              <button onClick={closeCart} className="soft-pill bg-[#fff6f2] px-3 py-1 text-sm font-medium">
                Cerrar
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {items.length === 0 && (
                <div className="soft-card p-5 text-center text-sm text-[#857d8e]">
                  Aún no agregas productos. ¡Descubre nuestros lazitos!
                </div>
              )}
              {items.map((item) => (
                <article key={item.id} className="soft-card flex gap-3 p-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-heading text-sm font-bold text-[#5b5161]">{item.product.name}</p>
                    <p className="text-xs text-[#857d8e]">
                      {item.selectedColor} · {item.selectedSize}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#6f6675]">
                      {formatMXN(item.product.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="soft-pill bg-[#fff6f2] p-1.5"
                        aria-label="Disminuir cantidad"
                      >
                        <MinusIcon className="h-4 w-4 text-[#6f6675]" />
                      </button>
                      <span className="text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="soft-pill bg-[#fff6f2] p-1.5"
                        aria-label="Aumentar cantidad"
                      >
                        <PlusIcon className="h-4 w-4 text-[#6f6675]" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto soft-pill bg-[#ffe7ef] p-1.5"
                        aria-label="Eliminar producto"
                      >
                        <TrashIcon className="h-4 w-4 text-[#9d6f73]" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 space-y-3 border-t border-[#f1e9e6] pt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#857d8e]">Subtotal</p>
                <p className="font-heading text-lg font-bold text-[#5b5161]">{formatMXN(subtotal)}</p>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="block soft-pill bg-[#d9a8a0] px-5 py-3 text-center font-semibold text-white transition hover:opacity-90"
              >
                Proceder al Pago
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
