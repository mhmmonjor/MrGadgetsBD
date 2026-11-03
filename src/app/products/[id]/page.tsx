
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Package,
} from "lucide-react";
import { products } from "@/data/products";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = Number(params.id);

  const product = products.find((item) => item.id === productId);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <Package className="mx-auto mb-4 h-12 w-12 text-slate-400" />
        <h1 className="text-2xl font-bold text-slate-900">
          Product Not Found
        </h1>
        <p className="mt-2 text-slate-500">
          এই প্রোডাক্টটি খুঁজে পাওয়া যায়নি।
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const discount =
    product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  const rating = product.rating ?? 4.8;
  const reviews = product.reviews ?? 120;

  function addToCart() {
    if (!product) return;
    try {
      const savedCart = localStorage.getItem("mrgadgets-cart");
      const cart = savedCart ? JSON.parse(savedCart) : [];

      const existingItem = cart.find(
        (item: { id: number }) => item.id === product.id
      );

      let updatedCart;

      if (existingItem) {
        updatedCart = cart.map(
          (item: { id: number; quantity: number }) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
        );
      } else {
        updatedCart = [
          ...cart,
          { ...product, quantity },
        ];
      }

      localStorage.setItem("mrgadgets-cart", JSON.stringify(updatedCart));
      setAdded(true);
    } catch {
      alert("কার্টে পণ্য যোগ করা যায়নি। আবার চেষ্টা করো।");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* Product Image */}
          <div>
            <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 p-6 sm:min-h-[480px]">
              {discount > 0 && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow">
                  -{discount}% OFF
                </span>
              )}

              <button
                onClick={() => setWishlist(!wishlist)}
                aria-label="Toggle wishlist"
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105"
              >
                <Heart
                  size={21}
                  className={
                    wishlist
                      ? "fill-red-500 text-red-500"
                      : "text-slate-600"
                  }
                />
              </button>

              <img
                src={product.image}
                alt={product.name}
                className="max-h-105 w-full object-contain mix-blend-multiply"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-white p-3"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} view ${item}`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Premium Product Information */}
          <div className="flex flex-col py-1 sm:py-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className={
                      index < Math.round(rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }
                  />
                ))}
              </div>

              <span className="text-sm font-bold">{rating.toFixed(1)}</span>
              <span className="text-sm text-slate-500">
                ({reviews} Reviews)
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Check size={13} className="mr-1 inline" />
                Available
              </span>
            </div>

            <div className="my-6 border-y border-slate-100 py-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  ৳{product.price.toLocaleString("en-BD")}
                </span>

                {product.oldPrice > product.price && (
                  <span className="text-lg text-slate-400 line-through">
                    ৳{product.oldPrice.toLocaleString("en-BD")}
                  </span>
                )}
              </div>

              {discount > 0 && (
                <p className="mt-2 text-sm font-medium text-emerald-700">
                  You save ৳
                  {(product.oldPrice - product.price).toLocaleString("en-BD")}{" "}
                  ({discount}% discount)
                </p>
              )}
            </div>

            <p className="text-sm leading-7 text-slate-600">
              Discover quality and everyday convenience with the{" "}
              <span className="font-semibold text-slate-800">
                {product.name}
              </span>
              . A premium choice for your lifestyle, with a clean design and
              great value.
            </p>

            {/* Quantity */}
            <div className="mt-7">
              <p className="mb-3 text-sm font-bold text-slate-800">
                Quantity
              </p>

              <div className="flex h-12 w-fit items-center rounded-xl border border-slate-200 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-full w-12 items-center justify-center rounded-l-xl text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-12 items-center justify-center rounded-r-xl text-slate-600 transition hover:bg-slate-100"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                onClick={addToCart}
                className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
              >
                {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                {added ? "Added to Cart" : "Add to Cart"}
              </button>

              <Link
                href="/cart"
                className="flex min-h-14 items-center justify-center rounded-xl border border-slate-200 px-5 py-4 text-center font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View Cart
              </Link>
            </div>

            {/* Trust Information */}
            <div className="mt-8 divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4">
              <div className="flex items-center gap-3 py-4">
                <Truck className="shrink-0 text-blue-600" size={22} />
                <div>
                  <p className="text-sm font-bold">Delivery Across Bangladesh</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Delivery options confirmed at checkout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <ShieldCheck className="shrink-0 text-blue-600" size={22} />
                <div>
                  <p className="text-sm font-bold">Quality Assurance</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Product support and warranty depend on the item
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <RotateCcw className="shrink-0 text-blue-600" size={22} />
                <div>
                  <p className="text-sm font-bold">Customer Support</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Contact us for product assistance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Information */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-extrabold sm:text-2xl">
            Product Information
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-500">
            Essential details about your selected product.
          </p>

          <div className="mt-6 divide-y divide-slate-100">
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <span className="text-sm text-slate-500">Product Name</span>
              <span className="text-right text-sm font-semibold">
                {product.name}
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <span className="text-sm text-slate-500">Category</span>
              <span className="text-sm font-semibold">{product.category}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <span className="text-sm text-slate-500">Product ID</span>
              <span className="text-sm font-semibold">{product.id}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <span className="text-sm text-slate-500">Availability</span>
              <span className="text-sm font-semibold text-emerald-700">
                Available
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
