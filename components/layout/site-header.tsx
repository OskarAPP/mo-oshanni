"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { navLinks } from "@/lib/catalog-data";
import { useCart } from "@/components/cart/cart-context";

export function SiteHeader() {
  const { itemCount, toggleCart } = useCart();

  return (
    <header
      className="sticky top-0 z-30 px-4 py-3 md:px-8"
      style={{
        background: "rgba(255, 255, 255, 0.65)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.35)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Mobile: Greeting + Avatar */}
        <div className="flex items-center gap-3 md:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#c4b5fd] to-[#f472b6]">
            <UserCircleIcon className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-[#9689a4]">¡Bienvenida! ✨</p>
            <p className="font-heading text-sm font-bold text-[#3b2e4a]">
              Lazitos Boutique
            </p>
          </div>
        </div>

        {/* Desktop: Brand */}
        <div className="hidden md:flex md:items-center">
          <Link
            href="/"
            className="font-heading text-2xl font-extrabold tracking-tight text-[#3b2e4a]"
          >
            Lazitos Boutique
          </Link>
        </div>

        {/* Desktop: Navigation */}
        <nav className="hidden gap-5 text-sm font-semibold text-[#6b5b7b] md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-[#ec4899]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Search pill — mobile */}
          <button
            aria-label="Buscar"
            className="flex h-9 items-center gap-2 rounded-full px-3 text-[#9689a4] md:hidden"
            style={{
              background: "rgba(255, 255, 255, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
            }}
          >
            <MagnifyingGlassIcon className="h-4 w-4" />
            <span className="text-xs">Buscar...</span>
          </button>

          {/* Search pill — desktop */}
          <button
            aria-label="Buscar"
            className="hidden h-9 items-center gap-2 rounded-full px-4 text-[#9689a4] transition hover:text-[#6b5b7b] md:flex"
            style={{
              background: "rgba(255, 255, 255, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
            }}
          >
            <MagnifyingGlassIcon className="h-4 w-4" />
            <span className="text-sm">Buscar</span>
          </button>

          {/* Cart — desktop only (mobile uses bottom nav) */}
          <button
            aria-label="Carrito"
            onClick={toggleCart}
            className="relative hidden h-9 w-9 items-center justify-center rounded-full md:flex"
            style={{
              background: "rgba(255, 255, 255, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
            }}
          >
            <ShoppingBagIcon className="h-5 w-5 text-[#6b5b7b]" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ec4899] text-[10px] font-bold text-white"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}
