
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Heart,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import AnnouncementBar from "./AnnouncementBar";
import { categories } from "./CategoryNav";

const CART_KEY = "mrgadgets-cart";
const WISHLIST_KEY = "mrgadgets-wishlist";
const MOBILE_MENU_EVENT = "mrgadgets:toggle-mobile-menu";

const searchSuggestions = [
  "iPhone 17 Pro",
  "Samsung Galaxy",
  "Apple Watch",
  "AirPods Pro",
  "Wireless Earbuds",
  "Smart Home Gadgets",
];

type CartItem = {
  id: number;
  quantity?: number;
};

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(
    null
  );

  // Animated Search Placeholder
  const [searchIndex, setSearchIndex] = useState(0);
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = searchSuggestions[searchIndex];

    let delay = isDeleting ? 45 : 95;

    if (!isDeleting && animatedPlaceholder === currentText) {
      delay = 1500;
    }

    if (isDeleting && animatedPlaceholder === "") {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setSearchIndex((previous) =>
          (previous + 1) % searchSuggestions.length
        );
      }, 300);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (animatedPlaceholder === currentText) {
          setIsDeleting(true);
        } else {
          setAnimatedPlaceholder(
            currentText.slice(0, animatedPlaceholder.length + 1)
          );
        }
      } else {
        setAnimatedPlaceholder((previous) => previous.slice(0, -1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [animatedPlaceholder, isDeleting, searchIndex]);

  // Cart and Wishlist Count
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
      } catch {
        setCartCount(0);
      }
    }

    function updateWishlistCount() {
      try {
        const savedWishlist: unknown = JSON.parse(
          localStorage.getItem(WISHLIST_KEY) || "[]"
        );

        setWishlistCount(
          Array.isArray(savedWishlist)
            ? savedWishlist.filter((id) => typeof id === "number").length
            : 0
        );
      } catch {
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

  // Mobile Bottom Navigation Menu Event
  useEffect(() => {
    function handleBottomMenuToggle() {
      setMobileMenuOpen((previous) => !previous);
      setOpenMobileCategory(null);
    }

    window.addEventListener(MOBILE_MENU_EVENT, handleBottomMenuToggle);

    return () => {
      window.removeEventListener(MOBILE_MENU_EVENT, handleBottomMenuToggle);
    };
  }, []);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
    setOpenMobileCategory(null);
  }

  function toggleMobileMenu() {
    setMobileMenuOpen((previous) => !previous);
    setOpenMobileCategory(null);
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <AnnouncementBar />

      {/* Main Header */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-9 shrink-0 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X size={25} /> : <Menu size={26} />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="min-w-0 shrink-0"
          >
            <Image
              src="/LOGO.png"
              alt="MRGadgetsBD Logo"
              width={220}
              height={75}
              priority
              className="h-auto w-28 object-contain sm:w-36 md:w-40 lg:w-48"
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
                placeholder={animatedPlaceholder}
                aria-label="Search products"
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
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
              <UserRound size={23} />
              <span className="text-xs font-medium">Account</span>
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative flex flex-col items-center gap-1 text-slate-600 transition hover:text-blue-600"
            >
              <Heart size={23} />
              <span className="hidden text-xs font-medium sm:block">
                Wishlist
              </span>

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative flex flex-col items-center gap-1 text-slate-600 transition hover:text-blue-600"
            >
              <ShoppingCart size={24} />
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
        <div className="px-3 pb-3 sm:px-4 md:hidden">
          <form action="/" method="GET">
            <div className="flex h-10 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-blue-500">
              <span className="flex items-center pl-3 text-xl text-slate-400">
                ⌕
              </span>

              <input
                type="search"
                name="search"
                placeholder={animatedPlaceholder}
                aria-label="Search gadgets"
                className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                className="shrink-0 bg-blue-600 px-3 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close menu backdrop"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 bg-slate-950/40 md:hidden"
        />
      )}

      {/* Mobile Category Drawer */}
      <div
        className={`absolute left-0 top-full z-50 w-full border-t border-slate-200 bg-white shadow-2xl transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-h-[70vh] overflow-y-auto overscroll-contain">

          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
            <div>
              <p className="text-sm font-bold text-slate-900">
                Explore Categories
              </p>
              <p className="text-xs text-slate-500">
                Discover your favourite gadgets
              </p>
            </div>

            <Link
              href="/account"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
            >
              <UserRound size={16} />
              My Account
            </Link>
          </div>

          {/* Categories */}
          <div className="p-3">
            {categories.map((category) => {
              const isOpen = openMobileCategory === category.name;

              return (
                <div
                  key={category.name}
                  className="border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={category.href}
                      onClick={closeMobileMenu}
                      className="flex-1 py-3 text-sm font-semibold text-slate-800 transition hover:text-blue-700"
                    >
                      {category.name}
                    </Link>

                    <button
                      type="button"
                      aria-label={`Toggle ${category.name} subcategories`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenMobileCategory(
                          isOpen ? null : category.name
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <ChevronDown
                        size={19}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mb-3 ml-2 space-y-1 border-l-2 border-blue-100 pl-4">
                      <Link
                        href={category.href}
                        onClick={closeMobileMenu}
                        className="block py-2 text-xs font-bold text-blue-700"
                      >
                        View All {category.name}
                      </Link>

                      {category.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="block py-2 text-sm text-slate-600 transition hover:text-blue-700"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Explore Products */}
          <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
            <Link
              href="/products"
              onClick={closeMobileMenu}
              className="flex items-center justify-center rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore All Products
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
