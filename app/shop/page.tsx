import type { Viewport } from "next";
import { ShopView } from "@/components/shop/shop-view";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eaf9f3" },
    { media: "(prefers-color-scheme: dark)", color: "#eaf9f3" },
  ],
  colorScheme: "light",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; collection?: string }>;
}) {
  const params = await searchParams;
  return <ShopView initialCategory={params.category} initialCollection={params.collection} />;
}
