import type { Viewport } from "next";
import { ShopView } from "@/components/shop/shop-view";
import { getProductsFromDb } from "@/lib/catalog-db";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; collection?: string }>;
}) {
  const params = await searchParams;
  const products = await getProductsFromDb();
  return (
    <ShopView
      products={products}
      initialCategory={params.category}
      initialCollection={params.collection}
    />
  );
}
