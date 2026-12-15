
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Check,
  Sparkles,
  Camera,
  Headphones,
  Wind,
  Projector,
} from "lucide-react";

const lifestyleProducts = [
  {
    id: 201,
    name: "Portable Rechargeable Fan",
    category: "Everyday Comfort",
    price: 1490,
    oldPrice: 1890,
    image:
      "https://images.unsplash.com/photo-1618941716938-b165c2d3e7b1?auto=format&fit=crop&w=700&q=85",
    icon: Wind,
  },
  {
    id: 202,
    name: "Premium Wireless Headphones",
    category: "Personal Audio",
    price: 2490,
    oldPrice: 2990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    icon: Headphones,
  },
  {
    id: 203,
    name: "Compact Digital Camera",
    category: "Creative Lifestyle",
    price: 12990,
    oldPrice: 14990,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    icon: Camera,
  },
  {
    id: 204,
    name: "Portable Mini Projector",
    category: "Home Entertainment",
    price: 8990,
    oldPrice: 10990,
    image:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=700&q=85",
    icon: Projector,
  },
];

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

export default function LifestyleCollection() {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Load saved Cart and Wishlist
  useEffect(() => {
    function loadSavedData() {
      try {
        const savedCart: unknown = JSON.parse(
          localStorage.getItem(CART_KEY) || "[]"
        );

        if (Array.isArray(savedCart)) {
          setCart(
            savedCart
              .filter((item) => typeof item?.id === "number")
              .map((item) => item.id)
          );
        }

        const savedWishlist: unknown = JSON.parse(
          localStorage.getItem(WISHLIST_KEY) || "[]"
        );

        if (Array.isArray(savedWishlist)) {
          setWishlist(
            savedWishlist.filter(
              (id): id is number => typeof id === "number"
            )
          );
        }
      } catch (error) {
        console.error("Unable to load saved data:", error);
      }
    }

    loadSavedData();

    window.addEventListener("wishlistUpdated", loadSavedData);

    return () => {
      window.removeEventListener("wishlistUpdated", loadSavedData);
    };
  }, []);

  // Add or Remove Cart
  function toggleCart(id: number) {
    const product = lifestyleProducts.find((item) => item.id === id);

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
            category: "Lifestyle",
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
      console.error("Unable to update cart:", error);
    }
  }

  // Add or Remove Wishlist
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
    <section className="overflow-hidden bg-white py-14 sm:py-16 lg:py-10">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">
        {/* Collection banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-[#0B1F3A] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300 sm:text-xs">
                <Sparkles size={14} />
                Everyday, Elevated
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                Lifestyle Collection
              </h2>

              <p className="mt-3 max-w-lg text-xs leading-6 text-slate-300 sm:text-sm">
                Discover thoughtful gadgets for comfort, creativity and
                entertainment—made to fit your everyday life.
              </p>

              <Link
                href="/products?category=lifestyle"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F3A] transition hover:bg-cyan-50 sm:text-sm"
              >
                Explore Lifestyle
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <Wind className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Comfort
                </span>
              </div>

              <div className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <Camera className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Creativity
                </span>
              </div>

              <div className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center sm:px-5">
                <Headphones className="mb-2 text-cyan-300" size={24} />
                <span className="text-[10px] font-semibold text-white sm:text-xs">
                  Audio
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section heading */}
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 sm:text-xs">
              Made for Your Lifestyle
            </p>

            <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Gadgets You'll Love
            </h3>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Practical picks for better everyday experiences.
            </p>
          </div>

          <Link
            href="/products?category=lifestyle"
            className="mb-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-blue-700 transition hover:text-blue-500 sm:text-sm"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Four product cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {lifestyleProducts.map((product) => {
            const isAdded = cart.includes(product.id);
            const isWishlisted = wishlist.includes(product.id);
            const ProductIcon = product.icon;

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
                    LIFESTYLE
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
