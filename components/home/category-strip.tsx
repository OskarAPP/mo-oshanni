import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalog-data";
import { SectionTitle } from "@/components/ui/section-title";

export function CategoryStrip() {
  return (
    <section className="mb-8">
      <SectionTitle title="Categorías destacadas" subtitle="Descubre por estilo y ocasión." />
      <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/shop?category=${category.name}`}
            className="min-w-32 text-center"
          >
            <div
              className="relative mx-auto h-24 w-24 overflow-hidden rounded-full ring-2 ring-[#c4b5fd]/50"
              style={{
                boxShadow: "0 6px 20px rgba(167, 139, 250, 0.12)",
              }}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-[#6b5b7b]">{category.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
