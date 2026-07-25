import { ProductCard } from "@/components/products/product-card";
import type { Product } from "@/lib/catalog-data";
import { SectionTitle } from "@/components/ui/section-title";

export function ProductRow({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
}) {
  return (
    <section className="mb-8">
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="scrollbar-hide scroll-fade-right flex gap-4 overflow-x-auto pb-2">
        {products.map((product) => (
          <div key={product.slug} className="w-52 shrink-0">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
