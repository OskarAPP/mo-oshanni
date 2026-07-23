"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ProductRow } from "@/components/products/product-row";
import { SoftAccordion } from "@/components/ui/soft-accordion";
import type { Product } from "@/lib/catalog-data";
import { products } from "@/lib/catalog-data";
import { formatMXN } from "@/lib/format";
import { useCart } from "@/components/cart/cart-context";

export function ProductDetailView({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState<Product["size"]>(product.size);

  const related = useMemo(
    () =>
      products
        .filter((item) => item.slug !== product.slug && item.category === product.category)
        .slice(0, 4),
    [product.category, product.slug],
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="soft-card relative h-[360px] overflow-hidden p-2 md:h-[460px]">
            <div className="relative h-full overflow-hidden rounded-[1.25rem]">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={image}
                onClick={() => setActiveImage(index)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl ${
                  activeImage === index ? "ring-2 ring-[#d9a8a0]" : ""
                }`}
                aria-label={`Imagen ${index + 1}`}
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

        <section>
          <p className="text-xs font-bold uppercase tracking-wide text-[#857d8e]">{product.category}</p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#5b5161]">{product.name}</h1>
          <p className="mt-2 text-2xl font-bold text-[#6f6675]">{formatMXN(product.price)}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#6f6675]">{product.description}</p>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-[#5b5161]">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((tone) => (
                <button
                  key={tone}
                  onClick={() => setColor(tone)}
                  className={`soft-pill px-4 py-2 text-sm ${
                    color === tone ? "bg-[#ffdccc] text-[#5b5161]" : "bg-white text-[#857d8e]"
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-[#5b5161]">Tamaño</p>
            <div className="flex gap-2">
              {(["mini", "mediano", "grande"] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setSize(option)}
                  className={`soft-pill px-4 py-2 text-sm capitalize ${
                    size === option ? "bg-[#dff4ed] text-[#5b5161]" : "bg-white text-[#857d8e]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(product, color, size)}
            className="mt-7 w-full soft-pill bg-[#d9a8a0] px-5 py-3.5 font-semibold text-white transition hover:opacity-90"
          >
            Añadir al Carrito
          </button>

          <div className="mt-6 rounded-2xl bg-[#fff6f2] p-3">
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

      <ProductRow title="También te puede gustar" products={related} />
    </div>
  );
}
