
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Check,
  House,
  ShieldCheck,
  Lightbulb,
  Wifi,
} from "lucide-react";

import { products } from "@/data/products";

const smartHomeProducts = products.filter((product) =>
  [101, 102, 103, 104].includes(product.id)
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

const productIcons: Record<number, typeof House> = {
  101: ShieldCheck,
  102: Lightbulb,
  103: Wifi,
  104: House,
};

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`;
}

export default function SmartHomeCollection() {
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
    const product = smartHomeProducts.find((item) => item.id === id);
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
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">

        {/* Collection Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-[#0B1F3A] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300 sm:text-xs">
                <House size={14} />
                Intelligent Living
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                Smart Home Collection
              </h2>

              <p className="mt-3 max-w-lg text-xs leading-6 text-slate-300 sm:text-sm">
                Make everyday living simpler with smarter security,
                lighting and connected home technology.
              </p>

              <Link
                href="/products?category=smart-home"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] transition hover:bg-cyan-50 sm:text-sm"
              >
                Explore Collection
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <ShieldCheck className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Security
                </span>
              </div>

              <div className="flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <Lightbulb className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Lighting
                </span>
              </div>

              <div className="flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <Wifi className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Connected
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 sm:text-xs">
              Upgrade Your Space
            </p>

            <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Smarter Living Starts Here
            </h3>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Explore technology designed for your home.
            </p>
          </div>

          <Link
            href="/products?category=smart-home"
            className="mb-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-blue-700 transition hover:text-blue-500 sm:text-sm"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Four Product Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {smartHomeProducts.map((product) => {
            const isAdded = cart.includes(product.id);
            const isWishlisted = wishlist.includes(product.id);
            const ProductIcon = productIcons[product.id] ?? House;

            const discount = Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
            );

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

                  <span className="absolute left-2 top-2 rounded-md bg-blue-600 px-2 py-1 text-[9px] font-extrabold text-white sm:left-3 sm:top-3 sm:text-[10px]">
                    SMART HOME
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
                  <p className="flex items-center gap-1 text-[10px] font-medium text-slate-500 sm:text-xs">
                    <ProductIcon size={13} />
                    {product.category}
                  </p>

                  <Link href={`/products/${product.id}`}>
                    <h4 className="mt-2 line-clamp-2 min-h-10 text-xs font-bold leading-5 text-[#0B1F3A] transition hover:text-blue-700 sm:text-sm">
                      {product.name}
                    </h4>
                  </Link>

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
          Product details, prices and availability are demo content.
          Actual inventory will be connected to the store database later.
        </p>
      </div>
    </section>
  );
}
