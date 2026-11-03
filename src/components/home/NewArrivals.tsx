
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Check,
  Sparkles,
} from "lucide-react";
import { products } from "@/data/products";

type CartProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
};

const CART_KEY = "mrgadgets-cart";

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`;
}

export default function NewArrivals() {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // নতুন পণ্যের প্রথম ৪টি দেখানো হচ্ছে।
  const newProducts = products.slice(0, 4);

  // আগে থেকে কার্টে থাকা পণ্য শনাক্ত করা।
  useEffect(() => {
    try {
      // Load Cart
      const savedCart = localStorage.getItem("mrgadgets-cart");

      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          setCart(
            parsed
              .filter(
                (item): item is CartProduct =>
                  typeof item?.id === "number"
              )
              .map((item) => item.id)
          );
        }
      }

      // Load Wishlist
      const savedWishlist = localStorage.getItem("mrgadgets-wishlist");

      if (savedWishlist) {
        const parsed: unknown = JSON.parse(savedWishlist);

        if (Array.isArray(parsed)) {
          setWishlist(
            parsed.filter(
              (id): id is number => typeof id === "number"
            )
          );
        }
      }
    } catch {
      console.error("Could not load saved cart or wishlist.");
    }
  }, []);

  // পণ্য কার্টে সংরক্ষণ করা।
  function toggleCart(id: number) {
    const product = newProducts.find((item) => item.id === id);

    if (!product) return;

    try {
      const savedCart: CartProduct[] = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
      );

      const existingProduct = savedCart.find((item) => item.id === id);

      let updatedCart: CartProduct[];

      if (existingProduct) {
        updatedCart = savedCart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...savedCart,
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

      localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));

      setCart((current) =>
        current.includes(id) ? current : [...current, id]
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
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
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={15} className="text-blue-600" />

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 sm:text-xs">
                Just Arrived
              </p>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              New Arrivals
            </h2>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Discover the latest gadgets for your lifestyle.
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

        {/* Product cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {newProducts.map((product) => {
            const isAdded = cart.includes(product.id);
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                {/* Product image */}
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

                  <span className="absolute left-2 top-2 rounded-md bg-blue-600 px-2 py-1 text-[9px] font-extrabold text-white sm:left-3 sm:top-3 sm:text-[10px]">
                    NEW
                  </span>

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

                {/* Product details */}
                <div className="p-3 sm:p-4">
                  <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
                    {product.category}
                  </p>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="mt-1.5 line-clamp-2 min-h-10 text-xs font-bold leading-5 text-[#0B1F3A] transition hover:text-blue-700 sm:text-sm">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-base font-extrabold text-[#0B1F3A] sm:text-lg">
                      {formatPrice(product.price)}
                    </span>

                    <span className="text-[10px] text-slate-400 line-through sm:text-xs">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  <p className="mt-1 text-[10px] font-semibold text-emerald-600 sm:text-xs">
                    Save {formatPrice(product.oldPrice - product.price)}
                  </p>

                  {/* Cart action */}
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

        {/* Demo note */}
        <p className="mt-5 text-[11px] leading-5 text-slate-500 sm:text-xs">
          Product information is demo content. Actual arrival dates and
          availability will be updated when the store database is connected.
        </p>
      </div>
    </section>
  );
}
