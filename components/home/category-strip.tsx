import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalog-data";
import { SectionTitle } from "@/components/ui/section-title";

export function CategoryStrip() {
  return (
    <section className="mb-8">
      <SectionTitle title="Categorías destacadas" subtitle="Descubre por estilo y ocasión." />
      <div className="flex gap-4 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/shop?category=${category.name}`}
            className="min-w-32 text-center"
          >
            <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full soft-shadow">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-[#6f6675]">{category.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
