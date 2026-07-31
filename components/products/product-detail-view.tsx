"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ProductRow } from "@/components/products/product-row";
import { SoftAccordion } from "@/components/ui/soft-accordion";
import type { Product } from "@/lib/catalog-data";
import { products } from "@/lib/catalog-data";
import { formatMXN } from "@/lib/format";
import { useCart } from "@/components/cart/cart-context";

export function ProductDetailView({
  product,
  allProducts = [],
}: {
  product: Product;
  allProducts?: Product[];
}) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState<Product["size"]>(product.size);

  const related = useMemo(
    () =>
      (allProducts.length > 0 ? allProducts : products)
        .filter((item) => item.slug !== product.slug && item.category === product.category)
        .slice(0, 4),
    [allProducts, product.category, product.slug],
  );

  return (
    <>
      {/* Full-width container — break out of parent padding on mobile */}
      <div className="-mx-4 md:mx-0">
        {/* ── Hero Gallery (50vh on mobile, grid on desktop) ── */}
        <div className="grid md:grid-cols-2 md:gap-6">
          {/* Image Section */}
          <div className="relative md:rounded-[2rem] md:overflow-hidden">
            {/* Main image — edge-to-edge on mobile */}
            <div className="relative h-[50vh] md:h-[460px]">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Bottom gradient to blend into content */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f5f0ff] via-[#f5f0ff]/60 to-transparent md:hidden" />
            </div>

            {/* Thumbnails */}
            <div className="scrollbar-hide absolute bottom-8 left-4 right-4 flex gap-2 md:relative md:bottom-auto md:left-auto md:right-auto md:mt-3 md:gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(index)}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl transition md:h-20 md:w-20 md:rounded-2xl ${
                    activeImage === index
                      ? "ring-2 ring-[#c4b5fd] ring-offset-2"
                      : "opacity-70"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── Bottom Sheet / Detail Panel ── */}
          <section
            className="relative -mt-6 rounded-t-[2.5rem] px-5 pb-28 pt-6 md:-mt-0 md:rounded-t-none md:px-0 md:pb-6 md:pt-0"
            style={{
              background: "rgba(255, 255, 255, 0.75)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            {/* Pull indicator (mobile only) */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#c4b5fd]/40 md:hidden" />

            <p className="inline-block rounded-full bg-[#ede9fe] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7c3aed]">
              {product.category}
            </p>

            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#3b2e4a]">
              {product.name}
            </h1>

            <p className="mt-2 text-2xl font-bold text-[#6b5b7b]">
              {formatMXN(product.price)}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#6b5b7b]">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-[#3b2e4a]">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((tone) => (
                  <motion.button
                    key={tone}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setColor(tone)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      color === tone
                        ? "bg-[#ec4899] text-white"
                        : "bg-white/60 text-[#6b5b7b]"
                    }`}
                    style={{
                      border:
                        color === tone
                          ? "1px solid transparent"
                          : "1px solid rgba(255,255,255,0.4)",
                    }}
                  >
                    {tone}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-[#3b2e4a]">Tamaño</p>
              <div className="flex gap-2">
                {(["mini", "mediano", "grande"] as const).map((option) => (
                  <motion.button
                    key={option}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSize(option)}
                    className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                      size === option
                        ? "bg-[#c4b5fd] text-white"
                        : "bg-white/60 text-[#6b5b7b]"
                    }`}
                    style={{
                      border:
                        size === option
                          ? "1px solid transparent"
                          : "1px solid rgba(255,255,255,0.4)",
                    }}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Accordion details */}
            <div className="mt-6 rounded-2xl bg-[#ede9fe]/50 p-3">
              <SoftAccordion
                items={[
                  {
                    title: "Detalles",
                    content: `${product.material} · Tamaño ${product.size} · Hecho a mano en México.`,
                  },
                  {
                    title: "Cuidado del material",
                    content: "Limpieza con paño seco o semihúmedo. Evitar agua directa.",
                  },
                  {
                    title: "Envío",
                    content: "Envío nacional 2-5 días hábiles. Empaque listo para regalo.",
                  },
                ]}
              />
            </div>
          </section>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-6">
        <ProductRow title="También te puede gustar" products={related} />
      </div>

      {/* ── Floating Action Bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-35 md:hidden"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 4.5rem)" }}
      >
        <div
          className="mx-3 flex items-center justify-between rounded-2xl px-4 py-3"
          style={{
            background: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            boxShadow: "0 -4px 24px rgba(167, 139, 250, 0.1)",
          }}
        >
          <div>
            <p className="text-xs text-[#9689a4]">Total</p>
            <p className="font-heading text-xl font-extrabold text-[#3b2e4a]">
              {formatMXN(product.price)}
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product, color, size)}
            className="rounded-full bg-[#ec4899] px-6 py-3 font-semibold text-white transition hover:bg-[#db2777]"
          >
            Añadir al Carrito
          </motion.button>
        </div>
      </div>

      {/* Desktop add-to-cart (inline, not floating) */}
      <div className="hidden md:block">
        {/* This button is inside the Bottom Sheet section above on desktop */}
      </div>
    </>
  );
}
