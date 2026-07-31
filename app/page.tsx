import type { Viewport } from "next";
import { CategoryStrip } from "@/components/home/category-strip";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { TestimonialSection } from "@/components/home/testimonial-section";
import { ProductRow } from "@/components/products/product-row";
import { getProductsFromDb } from "@/lib/catalog-db";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export default async function HomePage() {
  const products = await getProductsFromDb();
  const newProducts = products.filter((product) => product.isNew).slice(0, 6);

  return (
    <div>
      <HeroCarousel />
      <CategoryStrip />
      <ProductRow
        title="Recién llegados"
        subtitle="Diseños nuevos de edición limitada."
        products={newProducts}
      />
      <TestimonialSection />
    </div>
  );
}
