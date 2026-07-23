"use client";

import { FunnelIcon } from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/lib/catalog-data";

const PAGE_SIZE = 6;

export function ShopView({
  initialCategory,
  initialCollection,
}: {
  initialCategory?: string;
  initialCollection?: string;
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [type, setType] = useState(mapCategoryToType(initialCategory));
  const [color, setColor] = useState("todos");
  const [material, setMaterial] = useState("todos");
  const [size, setSize] = useState("todos");
  const [occasion, setOccasion] = useState("todos");

  const allColors = useMemo(
    () => [...new Set(products.flatMap((product) => product.colors))],
    [],
  );
  const allMaterials = useMemo(
    () => [...new Set(products.map((product) => product.material))],
    [],
  );

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        if (initialCollection === "especiales" && !product.isNew && product.occasion !== "ceremonia") {
          return false;
        }
        if (type !== "todos" && product.type !== type) return false;
        if (color !== "todos" && !product.colors.includes(color)) return false;
        if (material !== "todos" && product.material !== material) return false;
        if (size !== "todos" && product.size !== size) return false;
        if (occasion !== "todos" && product.occasion !== occasion) return false;
        return true;
      }),
    [initialCollection, type, color, material, size, occasion],
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-[#5b5161]">Catálogo completo</h1>
          <p className="mt-1 text-sm text-[#857d8e]">
            Diseños suaves para cada ocasión · {filtered.length} productos.
          </p>
        </div>
        <button
          onClick={() => setShowFilters((value) => !value)}
          className="soft-pill bg-white px-4 py-2 text-sm font-semibold text-[#6f6675] soft-shadow md:hidden"
        >
          <span className="inline-flex items-center gap-2">
            <FunnelIcon className="h-4 w-4" />
            Filtros
          </span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <aside className={`${showFilters ? "block" : "hidden"} md:block`}>
          <div className="soft-card space-y-3 p-4">
            <Filter
              label="Tipo"
              value={type}
              onChange={(value) => {
                setType(value);
                setVisibleCount(8);
              }}
              options={["todos", "clip", "diadema", "set"]}
            />
            <Filter
              label="Color"
              value={color}
              onChange={(value) => {
                setColor(value);
                setVisibleCount(8);
              }}
              options={["todos", ...allColors]}
            />
            <Filter
              label="Material"
              value={material}
              onChange={(value) => {
                setMaterial(value);
                setVisibleCount(8);
              }}
              options={["todos", ...allMaterials]}
            />
            <Filter
              label="Tamaño"
              value={size}
              onChange={(value) => {
                setSize(value);
                setVisibleCount(8);
              }}
              options={["todos", "mini", "mediano", "grande"]}
            />
            <Filter
              label="Ocasión"
              value={occasion}
              onChange={(value) => {
                setOccasion(value);
                setVisibleCount(8);
              }}
              options={["todos", "diario", "fiesta", "ceremonia"]}
            />
          </div>
        </aside>

        <section>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {filtered.slice(0, visibleCount).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setVisibleCount((value) => value + PAGE_SIZE)}
                className="soft-pill bg-[#dff4ed] px-5 py-2.5 font-semibold text-[#5b5161]"
              >
                Cargar más
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function mapCategoryToType(initialCategory?: string) {
  const value = initialCategory?.toLowerCase();
  if (value?.includes("clip")) return "clip";
  if (value?.includes("diadema")) return "diadema";
  if (value?.includes("set")) return "set";
  return "todos";
}

function Filter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-[#857d8e]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border-none bg-[#fff6f2] px-3 py-2 text-sm text-[#5b5161] outline-none ring-2 ring-transparent focus:ring-[#ffdccc]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option === "todos" ? "Todos" : option}
          </option>
        ))}
      </select>
    </label>
  );
}
