
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Grid2X2,
  Store,
  House,
  ShoppingCart,
  UserRound,
} from "lucide-react";

const CART_KEY = "mrgadgets-cart";
const MOBILE_MENU_EVENT = "mrgadgets:toggle-mobile-menu";

type CartItem = {
  id: number;
  quantity?: number;
};

const navItems = [
  {
    label: "Menu",
    href: "/#categories",
    icon: Grid2X2,
  },
  {
    label: "Shop",
    href: "/products",
    icon: Store,
  },
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
  {
    label: "Account",
    href: "/account",
    icon: UserRound,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      try {
        const savedCart: CartItem[] = JSON.parse(
          localStorage.getItem(CART_KEY) || "[]"
        );

        const totalItems = Array.isArray(savedCart)
          ? savedCart.reduce(
              (total, item) =>
                total + (Number(item.quantity) || 1),
              0
            )
          : 0;

        setCartCount(totalItems);
      } catch {
        setCartCount(0);
      }
    }

    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/#categories") return false;

    return pathname === href || pathname.startsWith(href + "/");
  };

  function openMobileMenu() {
    window.dispatchEvent(
      new CustomEvent(MOBILE_MENU_EVENT)
    );
  }

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-2 left-3 right-3 z-50 md:hidden"
    >
      <div className="relative mx-auto max-w-[520px]">

        {/* Premium Glass Navigation */}
        <div className="flex h-[76px] items-center justify-around rounded-[26px] border border-white/70 bg-white/55 px-2 shadow-[0_8px_35px_rgba(15,23,42,0.14)] backdrop-blur-2xl">

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            {/* Menu Button */}
            if (item.label === "Menu") {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={openMobileMenu}
                  aria-label="Open categories menu"
                  className="flex min-w-[54px] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-slate-600 transition-all duration-300 hover:text-blue-600 active:scale-90"
                >
                  <Icon size={22} strokeWidth={2} />
                  <span className="text-[10px] font-medium tracking-wide">
                    Menu
                  </span>
                </button>
              );
            }

            {/* Elevated Home Button */}
            if (item.label === "Home") {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label="Home"
                  aria-current={active ? "page" : undefined}
                  className="relative -mt-9 flex min-w-[58px] flex-col items-center justify-center"
                >
                  <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-[5px] border-[#DFF6FF] bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 text-white shadow-[0_7px_22px_rgba(37,99,235,0.4)] transition-all duration-300 hover:scale-110 active:scale-95">
                    <Icon size={26} strokeWidth={2.5} />
                  </span>

                  <span className="mt-1 text-[11px] font-bold tracking-wide text-blue-700">
                    Home
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={
                  item.label === "Cart"
                    ? `Cart, ${cartCount} items`
                    : item.label
                }
                className={`flex min-w-[54px] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 transition-all duration-300 active:scale-90 ${
                  active
                    ? "text-blue-700"
                    : "text-slate-600 hover:text-blue-600"
                }`}
              >
                <span className="relative">
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.6 : 2}
                    className="transition-all duration-300"
                  />

                  {item.label === "Cart" && cartCount > 0 && (
                    <span className="absolute -right-3 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-white bg-blue-600 px-1 text-[9px] font-bold text-white shadow-md">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </span>

                <span
                  className={`text-[10px] tracking-wide ${
                    active ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
