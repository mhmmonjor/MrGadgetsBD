
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AnnouncementBar from "./AnnouncementBar";

const CART_KEY = "mrgadgets-cart";
const WISHLIST_KEY = "mrgadgets-wishlist";

type CartItem = {
  id: number;
  quantity?: number;
};

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      try {
        const savedCart: CartItem[] = JSON.parse(
          localStorage.getItem(CART_KEY) || "[]"
        );

        const totalItems = savedCart.reduce(
          (total, item) => total + (Number(item.quantity) || 1),
          0
        );

        setCartCount(totalItems);
      } catch (error) {
        console.error("Unable to read cart:", error);
        setCartCount(0);
      }
    }

    function updateWishlistCount() {
      try {
        const savedWishlist: unknown = JSON.parse(
          localStorage.getItem(WISHLIST_KEY) || "[]"
        );

        if (Array.isArray(savedWishlist)) {
          const validItems = savedWishlist.filter(
            (id): id is number => typeof id === "number"
          );

          setWishlistCount(validItems.length);
        } else {
          setWishlistCount(0);
        }
      } catch (error) {
        console.error("Unable to read wishlist:", error);
        setWishlistCount(0);
      }
    }

    function updateAllCounts() {
      updateCartCount();
      updateWishlistCount();
    }

    updateAllCounts();

    window.addEventListener("storage", updateAllCounts);
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("wishlistUpdated", updateWishlistCount);

    return () => {
      window.removeEventListener("storage", updateAllCounts);
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("wishlistUpdated", updateWishlistCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <AnnouncementBar />

      {/* Main Header */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:gap-8">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/LOGO.png"
              alt="MRGadgetsBD Logo"
              width={220}
              height={75}
              priority
              className="h-auto w-36 object-contain sm:w-44 lg:w-52"
            />
          </Link>

          {/* Desktop Search */}
          <form
            action="/"
            method="GET"
            className="hidden min-w-0 max-w-2xl flex-1 md:flex"
          >
            <div className="flex h-12 w-full items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
              <span className="pl-4 text-xl text-slate-400">⌕</span>

              <input
                type="search"
                name="search"
                placeholder="Search for products, brands and more..."
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                aria-label="Search"
                className="m-1 flex h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Search
              </button>
            </div>
          </form>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <Link
              href="/account"
              className="hidden flex-col items-center gap-1 text-slate-600 transition hover:text-blue-600 sm:flex"
            >
              <span className="text-2xl">♙</span>
              <span className="text-xs font-medium">Account</span>
            </Link>

            {/* Wishlist with live count */}
            <Link
              href="/wishlist"
              className="relative flex flex-col items-center gap-1 text-slate-600 transition hover:text-blue-600"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <span className="text-2xl">♡</span>

              <span className="hidden text-xs font-medium sm:block">
                Wishlist
              </span>

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart with live count */}
            <Link
              href="/cart"
              className="relative flex flex-col items-center gap-1 text-slate-600 transition hover:text-blue-600"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <span className="text-2xl">🛒</span>

              <span className="hidden text-xs font-medium sm:block">
                Cart
              </span>

              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="px-4 pb-4 md:hidden">
          <form action="/" method="GET">
            <div className="flex h-11 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus-within:border-blue-500">
              <span className="flex items-center pl-3 text-xl text-slate-400">
                ⌕
              </span>

              <input
                type="search"
                name="search"
                placeholder="Search gadgets and accessories..."
                className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
              />

              <button
                type="submit"
                className="bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
