import type { Viewport } from "next";
import { CartPageView } from "@/components/cart/cart-page-view";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#fff5ef" },
  ],
  colorScheme: "light",
};

export default function CartPage() {
  return <CartPageView />;
}
