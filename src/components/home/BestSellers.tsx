"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
  Check,
} from "lucide-react";
import { bestSellers } from "@/data/products";

type CartItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
};

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`;
}

export default function BestSellers() {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    try {
      // Load Cart
      const savedCart = localStorage.getItem("mrgadgets-cart");

      if (savedCart) {
        const items: CartItem[] = JSON.parse(savedCart);
        setCart(items.map((item) => item.id));
      }

      // Load Wishlist
      const savedWishlist = localStorage.getItem("mrgadgets-wishlist");

      if (savedWishlist) {
        const parsed: unknown = JSON.parse(savedWishlist);

        if (Array.isArray(parsed)) {
          setWishlist(
            parsed.filter((id): id is number => typeof id === "number")
          );
        }
      }
    } catch {
      console.error("Could not load saved cart or wishlist.");
    }
  }, []);

  function toggleCart(id: number) {
    const product = bestSellers.find((item) => item.id === id);

    if (!product) return;

    try {
      const savedCart = localStorage.getItem("mrgadgets-cart");
      const parsed: unknown = savedCart ? JSON.parse(savedCart) : [];

      const currentCart: CartItem[] = Array.isArray(parsed)
        ? parsed
        : [];

      const existingProduct = currentCart.find(
        (item) => item.id === id
      );

      let updatedCart: CartItem[];

      if (existingProduct) {
        updatedCart = currentCart.map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...currentCart,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            oldPrice: product.oldPrice,
            image: product.image,
            quantity: 1,
          },
        ];
      }

      localStorage.setItem(
        "mrgadgets-cart",
        JSON.stringify(updatedCart)
      );
      window.dispatchEvent(new Event("cartUpdated"));

      setCart(updatedCart.map((item) => item.id));
    } catch {
      alert("Cart update failed. Please try again.");
    }
  }

  function toggleWishlist(id: number) {
    const updatedWishlist = wishlist.includes(id)
      ? wishlist.filter((item) => item !== id)
      : [...wishlist, id];

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "mrgadgets-wishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(new Event("wishlistUpdated"));
  }

  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-10">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 sm:text-xs">
                Customer Favorites
              </p>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Best Sellers
            </h2>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Customer-loved gadgets for your everyday lifestyle.
            </p>
          </div>

          <Link
            href="/products"
            className="mb-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-blue-700 transition hover:text-blue-500 sm:text-sm"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {bestSellers.map((product) => {
            const isAdded = cart.includes(product.id);
            const isWishlisted = wishlist.includes(product.id);

            const discount =
              product.oldPrice > 0
                ? Math.round(
                  ((product.oldPrice - product.price) /
                    product.oldPrice) *
                  100
                )
                : 0;

            return (
              <article
                key={product.id}
                className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative overflow-hidden bg-[#f4f6fa]">
                  <Link
                    href={`/products/${product.id}`}
                    aria-label={`View ${product.name}`}
                    className="block"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  {discount > 0 && (
                    <span className="absolute left-2 top-2 rounded-md bg-orange-500 px-2 py-1 text-[9px] font-extrabold text-white sm:left-3 sm:top-3 sm:text-[10px]">
                      -{discount}%
                    </span>
                  )}

                  {product.badge && (
                    <span className="absolute left-2 top-8 mt-1 rounded bg-[#0B1F3A] px-2 py-1 text-[8px] font-bold tracking-wide text-white sm:left-3 sm:top-10 sm:text-[9px]">
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      isWishlisted
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition sm:right-3 sm:top-3 ${isWishlisted
                      ? "bg-rose-500 text-white"
                      : "bg-white/95 text-slate-600 hover:bg-rose-50 hover:text-rose-500"
                      }`}
                  >
                    <Heart
                      size={16}
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="p-3 sm:p-4">
                  <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
                    {product.category}
                  </p>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="mt-1.5 line-clamp-2 min-h-10 text-xs font-bold leading-5 text-[#0B1F3A] transition hover:text-blue-700 sm:text-sm">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-1">
                    <Star
                      size={12}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />
                    <span className="text-[10px] font-bold text-slate-700 sm:text-xs">
                      {product.rating ?? "New"}
                    </span>
                    <span className="truncate text-[9px] text-slate-400 sm:text-[10px]">
                      ({product.reviews ?? 0} reviews)
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-base font-extrabold text-[#0B1F3A] sm:text-lg">
                      {formatPrice(product.price)}
                    </span>

                    {product.oldPrice > product.price && (
                      <span className="text-[10px] text-slate-400 line-through sm:text-xs">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}
                  </div>

                  {product.oldPrice > product.price && (
                    <p className="mt-1 text-[10px] font-semibold text-emerald-600 sm:text-xs">
                      Save {formatPrice(product.oldPrice - product.price)}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleCart(product.id)}
                    className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-[10px] font-bold transition sm:gap-2 sm:text-xs ${isAdded
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : "bg-[#0B1F3A] text-white hover:bg-blue-700"
                      }`}
                  >
                    {isAdded ? (
                      <Check size={15} />
                    ) : (
                      <ShoppingCart size={15} />
                    )}
                    {isAdded ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-3 text-[11px] leading-5 text-slate-600 sm:items-center sm:px-4 sm:text-xs">
          <Star
            size={15}
            className="mt-0.5 shrink-0 text-blue-700 sm:mt-0"
          />
          <p>
            Discover popular gadgets picked for your lifestyle. Product
            ratings, prices and popularity labels are demo content until
            connected to real store data.
          </p>
        </div>
      </div>
    </section>
  );
}
