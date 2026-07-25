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
            className="fixed inset-0 z-40 bg-[#3b2e4a]/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-label="Cerrar carrito"
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col p-5"
            style={{
              background: "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
              boxShadow: "-8px 0 40px rgba(167, 139, 250, 0.12)",
            }}
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ duration: 0.34, ease: "easeOut" }}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#3b2e4a]">Tu carrito</h2>
              <button
                onClick={closeCart}
                className="rounded-full bg-[#ede9fe] px-3 py-1 text-sm font-medium text-[#6b5b7b]"
              >
                Cerrar
              </button>
            </div>

            <div className="scrollbar-hide flex-1 space-y-4 overflow-y-auto pr-1">
              {items.length === 0 && (
                <div className="glass-card p-5 text-center text-sm text-[#9689a4]">
                  Aún no agregas productos. ¡Descubre nuestros lazitos!
                </div>
              )}
              {items.map((item) => (
                <article key={item.id} className="glass-card flex gap-3 p-3">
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
                    <p className="font-heading text-sm font-bold text-[#3b2e4a]">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#9689a4]">
                      {item.selectedColor} · {item.selectedSize}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#6b5b7b]">
                      {formatMXN(item.product.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded-full bg-[#ede9fe] p-1.5"
                        aria-label="Disminuir cantidad"
                      >
                        <MinusIcon className="h-4 w-4 text-[#6b5b7b]" />
                      </motion.button>
                      <span className="text-sm font-semibold text-[#3b2e4a]">{item.quantity}</span>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded-full bg-[#ede9fe] p-1.5"
                        aria-label="Aumentar cantidad"
                      >
                        <PlusIcon className="h-4 w-4 text-[#6b5b7b]" />
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto rounded-full bg-[#fce7f3] p-1.5"
                        aria-label="Eliminar producto"
                      >
                        <TrashIcon className="h-4 w-4 text-[#ec4899]" />
                      </motion.button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 space-y-3 border-t border-[#c4b5fd]/20 pt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#9689a4]">Subtotal</p>
                <p className="font-heading text-lg font-bold text-[#3b2e4a]">
                  {formatMXN(subtotal)}
                </p>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="block rounded-full bg-[#ec4899] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#db2777]"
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
