"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { navLinks, subCategories } from "@/lib/catalog-data";
import { useCart } from "@/components/cart/cart-context";
import { useState } from "react";

export function SiteHeader() {
  const { itemCount, toggleCart } = useCart();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/70 bg-[#fffaf6]/90 px-4 py-3 backdrop-blur md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            aria-label="Abrir menú"
            onClick={() => setOpenMenu(true)}
            className="soft-pill soft-shadow bg-white p-2.5 md:hidden"
          >
            <Bars3Icon className="h-5 w-5 text-[#6f6675]" />
          </button>

          <div className="flex flex-1 items-center justify-center md:justify-start">
            <Link href="/" className="font-heading text-lg font-extrabold text-[#5b5161] md:text-2xl">
              Lazitos Boutique
            </Link>
          </div>

          <nav className="hidden gap-5 text-sm font-semibold text-[#6f6675] md:flex">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-[#d9a8a0]">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-3 flex items-center gap-2 md:ml-6">
            <button aria-label="Buscar" className="soft-pill soft-shadow bg-white p-2.5">
              <MagnifyingGlassIcon className="h-5 w-5 text-[#6f6675]" />
            </button>
            <button
              aria-label="Carrito"
              onClick={toggleCart}
              className="soft-pill soft-shadow relative bg-white p-2.5"
            >
              <ShoppingBagIcon className="h-5 w-5 text-[#6f6675]" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ffdccc] text-xs font-bold text-[#6f6675]">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {openMenu && (
          <>
            <motion.button
              aria-label="Cerrar menú"
              className="fixed inset-0 z-40 bg-[#4b4453]/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenMenu(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 flex h-full w-[84%] max-w-[320px] flex-col rounded-r-3xl bg-white p-6 soft-shadow"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.34, ease: "easeOut" }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-heading text-lg font-extrabold text-[#5b5161]">Menú</span>
                <button
                  aria-label="Cerrar menú"
                  onClick={() => setOpenMenu(false)}
                  className="soft-pill bg-[#fff6f2] p-2"
                >
                  <XMarkIcon className="h-5 w-5 text-[#6f6675]" />
                </button>
              </div>

              <div className="space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block rounded-2xl px-3 py-2 text-[#5b5161] transition hover:bg-[#fff6f2]"
                    onClick={() => setOpenMenu(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-7 rounded-2xl bg-[#f8f2ff] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#857d8e]">
                  Subcategorías
                </p>
                <ul className="space-y-2">
                  {subCategories.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/shop?category=${item}`}
                        className="text-sm text-[#6f6675] hover:text-[#d9a8a0]"
                        onClick={() => setOpenMenu(false)}
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

