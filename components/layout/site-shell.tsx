"use client";

import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageTransition } from "@/components/layout/page-transition";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-8">
        <PageTransition>{children}</PageTransition>
      </main>
      <footer className="mt-6 border-t border-white/70 bg-[#fffaf6] px-4 py-8 text-center text-sm text-[#857d8e]">
        Hecho artesanalmente en México · Lazitos Boutique
      </footer>
      <CartDrawer />
    </div>
  );
}

