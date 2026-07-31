"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/catalog-data";
import type { Product } from "@/lib/catalog-data";
import { useCart } from "@/components/cart/cart-context";
import { formatMXN } from "@/lib/format";

export function SiteHeader() {
  const { itemCount, toggleCart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dbProducts, setDbProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDbProducts(data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredProducts = searchQuery.trim()
    ? dbProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.colors.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
          p.material.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  return (
    <>
      <header className="sticky top-0 z-30 w-full pt-2 pb-1 md:py-3 md:px-8">
        {/* ── MOBILE HEADER: Compact Floating Dynamic Island ── */}
        <div className="mx-3.5 md:hidden">
          <div
            className="flex items-center justify-between rounded-full px-3.5 py-2"
            style={{
              background: "rgba(255, 255, 255, 0.82)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              border: "1px solid rgba(255, 255, 255, 0.55)",
              boxShadow: "0 8px 24px -4px rgba(167, 139, 250, 0.22)",
            }}
          >
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#c4b5fd] to-[#f472b6] shadow-sm">
                <SparklesIcon className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-heading text-sm font-extrabold tracking-tight text-[#3b2e4a]">
                Lazitos Boutique
              </span>
            </Link>

            {/* Compact Search Trigger */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs text-[#9689a4] transition active:scale-[0.96]"
              style={{
                border: "1px solid rgba(255, 255, 255, 0.7)",
              }}
            >
              <MagnifyingGlassIcon className="h-3.5 w-3.5 text-[#ec4899]" />
              <span className="text-[11px] font-semibold text-[#6b5b7b]">Buscar</span>
            </button>
          </div>
        </div>

        {/* ── DESKTOP HEADER ── */}
        <div className="hidden md:mx-auto md:flex md:max-w-6xl md:items-center md:justify-between md:rounded-full md:px-6 md:py-3"
          style={{
            background: "rgba(255, 255, 255, 0.72)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            boxShadow: "0 8px 32px rgba(167, 139, 250, 0.1)",
          }}
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight text-[#3b2e4a]"
          >
            <SparklesIcon className="h-6 w-6 text-[#ec4899]" />
            Lazitos Boutique
          </Link>

          {/* Navigation links */}
          <nav className="flex gap-6 text-sm font-semibold text-[#6b5b7b]">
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
          <div className="flex items-center gap-3">
            <button
              aria-label="Buscar"
              onClick={() => setIsSearchOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-sm text-[#9689a4] transition hover:text-[#6b5b7b] border border-white/60"
            >
              <MagnifyingGlassIcon className="h-4 w-4 text-[#ec4899]" />
              <span>Buscar productos...</span>
            </button>

            <button
              aria-label="Carrito"
              onClick={toggleCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/70 border border-white/60 text-[#6b5b7b] transition hover:bg-white"
            >
              <ShoppingBagIcon className="h-5 w-5" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ec4899] text-[10px] font-bold text-white shadow-sm"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ── LIVE INTERACTIVE SEARCH OVERLAY / MODAL ── */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#3b2e4a]/40 p-4 backdrop-blur-md"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-xl rounded-[2.5rem] p-5 shadow-2xl"
              style={{
                background: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(32px)",
                WebkitBackdropFilter: "blur(32px)",
                border: "1px solid rgba(255, 255, 255, 0.6)",
              }}
            >
              {/* Header inside modal */}
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <MagnifyingGlassIcon className="h-5 w-5 text-[#ec4899]" />
                  <h3 className="font-heading text-lg font-bold text-[#3b2e4a]">
                    Buscar en el catálogo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="rounded-full bg-[#ede9fe] p-1.5 text-[#6b5b7b] transition hover:bg-[#c4b5fd]"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>

              {/* Input field */}
              <div className="relative mt-2">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Escribe: diadema, rosa, clip, fiesta..."
                  className="w-full rounded-2xl bg-white/80 px-4 py-3 text-sm text-[#3b2e4a] placeholder-[#9689a4] outline-none ring-2 ring-[#c4b5fd]/60 focus:ring-[#ec4899]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-3 text-xs font-semibold text-[#9689a4]"
                  >
                    Borrar
                  </button>
                )}
              </div>

              {/* Quick suggestions if query empty */}
              {!searchQuery && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9689a4]">
                    Sugerencias populares
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Diademas", "Clips", "Sets", "Rosa Rubor", "Fiesta"].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSearchQuery(tag)}
                        className="rounded-full bg-[#ede9fe] px-3 py-1.5 text-xs font-semibold text-[#7c3aed] transition hover:bg-[#c4b5fd] hover:text-white"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Results */}
              {searchQuery && (
                <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-2 pr-1 scrollbar-hide">
                  {filteredProducts.length === 0 ? (
                    <p className="py-6 text-center text-sm text-[#9689a4]">
                      No encontramos productos para &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    filteredProducts.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/product/${product.slug}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center gap-3 rounded-2xl bg-white/70 p-2.5 transition hover:bg-white"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-heading text-sm font-bold text-[#3b2e4a]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#9689a4]">
                            {product.category} · {product.material}
                          </p>
                        </div>
                        <p className="text-sm font-bold text-[#ec4899]">
                          {formatMXN(product.price)}
                        </p>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

