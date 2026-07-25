import type { Viewport } from "next";
import { CartPageView } from "@/components/cart/cart-page-view";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#f5f0ff" },
  ],
  colorScheme: "light",
};

export default function CartPage() {
  return <CartPageView />;
}
