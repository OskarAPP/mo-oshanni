"use client";

import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { PageTransition } from "@/components/layout/page-transition";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-6">
        <PageTransition>{children}</PageTransition>
      </main>
      <footer className="mt-6 hidden border-t border-white/30 px-4 py-8 text-center text-sm text-[#9689a4] md:block">
        Hecho artesanalmente en México · Lazitos Boutique
      </footer>
      <CartDrawer />
      <BottomNav />
    </div>
  );
}
