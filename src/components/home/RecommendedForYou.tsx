
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Check,
  Sparkles,
  Star,
} from "lucide-react";

import { products } from "@/data/products";

const recommendedProducts = products.filter((product) =>
  [301, 302, 303, 304].includes(product.id)
);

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
const WISHLIST_KEY = "mrgadgets-wishlist";

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`;
}

export default function RecommendedForYou() {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    try {
      const savedCart: CartProduct[] = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
      );

      const savedWishlist: number[] = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]"
      );

      setCart(savedCart.map((item) => item.id));
      setWishlist(savedWishlist);
    } catch (error) {
      console.error("Unable to load saved data:", error);
    }
  }, []);

  function toggleCart(id: number) {
    const product = recommendedProducts.find((item) => item.id === id);
    if (!product) return;

    try {
      const savedCart: CartProduct[] = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
      );

      const existingProduct = savedCart.find((item) => item.id === id);

      const updatedCart: CartProduct[] = existingProduct
        ? savedCart.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [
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

      localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));

      setCart(updatedCart.map((item) => item.id));
    } catch (error) {
      console.error("Unable to update cart:", error);
    }
  }

  function toggleWishlist(id: number) {
    const updatedWishlist = wishlist.includes(id)
      ? wishlist.filter((item) => item !== id)
      : [...wishlist, id];

    setWishlist(updatedWishlist);
    localStorage.setItem(
      WISHLIST_KEY,
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(new Event("wishlistUpdated"));
  }

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-3 sm:mb-9">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              <Sparkles size={16} />
              Picked for You
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Recommended for You
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-slate-500 sm:text-sm">
              Explore gadgets selected to bring more convenience to your
              everyday life.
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
          {recommendedProducts.map((product) => {
            const isAdded = cart.includes(product.id);
            const isWishlisted = wishlist.includes(product.id);

            const discount = Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
            );

            return (
              <article
                key={product.id}
                className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative overflow-hidden bg-slate-50">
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

                  <span className="absolute left-2 top-2 rounded-md bg-[#0B1F3A] px-2 py-1 text-[9px] font-extrabold text-white sm:left-3 sm:top-3 sm:text-[10px]">
                    {product.badge}
                  </span>

                  <span className="absolute right-2 top-2 rounded-md bg-orange-500 px-2 py-1 text-[9px] font-extrabold text-white sm:right-3 sm:top-3 sm:text-[10px]">
                    -{discount}%
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      isWishlisted
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className={`absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition sm:bottom-3 sm:right-3 ${
                      isWishlisted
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
                    <h3 className="mt-2 line-clamp-2 min-h-10 text-xs font-bold leading-5 text-[#0B1F3A] transition hover:text-blue-700 sm:text-sm">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-1">
                    <Star
                      size={13}
                      className="fill-amber-400 text-amber-400"
                    />
                    <span className="text-[11px] font-bold text-slate-700">
                      {product.rating ?? 4.5}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      ({product.reviews ?? 0} reviews)
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-base font-extrabold text-[#0B1F3A] sm:text-lg">
                      {formatPrice(product.price)}
                    </span>

                    <span className="text-[10px] text-slate-400 line-through sm:text-xs">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCart(product.id)}
                    className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-[10px] font-bold transition sm:gap-2 sm:text-xs ${
                      isAdded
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

        <p className="mt-5 text-[11px] leading-5 text-slate-500 sm:text-xs">
          Demo recommendations. Personalized recommendations will be
          developed after the backend is connected.
        </p>
      </div>
    </section>
  );
}
