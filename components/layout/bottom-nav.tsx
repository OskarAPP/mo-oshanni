"use client";

import { motion } from "framer-motion";
import {
  HomeIcon,
  Squares2X2Icon,
  HeartIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import {
  HomeIcon as HomeIconSolid,
  Squares2X2Icon as Squares2X2IconSolid,
  HeartIcon as HeartIconSolid,
  ShoppingBagIcon as ShoppingBagIconSolid,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/cart-context";

const tabs = [
  {
    label: "Inicio",
    href: "/",
    icon: HomeIcon,
    iconActive: HomeIconSolid,
  },
  {
    label: "Catálogo",
    href: "/shop",
    icon: Squares2X2Icon,
    iconActive: Squares2X2IconSolid,
  },
  {
    label: "Favoritos",
    href: "/shop",
    icon: HeartIcon,
    iconActive: HeartIconSolid,
  },
  {
    label: "Carrito",
    href: "#cart",
    icon: ShoppingBagIcon,
    iconActive: ShoppingBagIconSolid,
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const { itemCount, toggleCart } = useCart();

  const activeIndex = (() => {
    if (pathname === "/") return 0;
    if (pathname.startsWith("/shop") || pathname.startsWith("/product")) return 1;
    if (pathname.startsWith("/cart")) return 3;
    return 0;
  })();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div
        className="mx-3 mb-2 flex items-center justify-around rounded-[1.75rem] px-2 py-2"
        style={{
          background: "rgba(255, 255, 255, 0.72)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          boxShadow: "0 8px 32px rgba(167, 139, 250, 0.12), 0 2px 8px rgba(0,0,0,0.04)",
        }}
      >
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          const Icon = isActive ? tab.iconActive : tab.icon;
          const isCart = tab.href === "#cart";

          const content = (
            <div className="relative flex flex-col items-center gap-0.5 px-4 py-1.5">
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: "rgba(244, 114, 182, 0.12)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <div className="relative">
                <Icon
                  className={`h-6 w-6 transition-colors ${
                    isActive ? "text-[#ec4899]" : "text-[#9689a4]"
                  }`}
                />
                {isCart && itemCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ec4899] text-[10px] font-bold text-white">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold transition-colors ${
                  isActive ? "text-[#ec4899]" : "text-[#9689a4]"
                }`}
              >
                {tab.label}
              </span>
            </div>
          );

          if (isCart) {
            return (
              <motion.button
                key={tab.label}
                whileTap={{ scale: 0.9 }}
                onClick={toggleCart}
                className="relative"
                aria-label="Abrir carrito"
              >
                {content}
              </motion.button>
            );
          }

          return (
            <Link key={tab.label} href={tab.href}>
              <motion.div whileTap={{ scale: 0.9 }} className="relative">
                {content}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
