import type { Viewport } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/products/product-detail-view";
import { getProductsFromDb, getProductBySlugFromDb } from "@/lib/catalog-db";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export async function generateStaticParams() {
  const products = await getProductsFromDb();
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlugFromDb(slug);

  if (!product) notFound();

  const allProducts = await getProductsFromDb();

  return <ProductDetailView product={product} allProducts={allProducts} />;
}
