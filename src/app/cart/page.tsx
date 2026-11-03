
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ShieldCheck,
  Truck,
  PackageCheck,
} from "lucide-react";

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

function notifyCartUpdated() {
  window.dispatchEvent(new Event("cartUpdated"));
}

function saveCart(cart: CartProduct[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  notifyCartUpdated();
}

export default function CartPage() {
  const [cart, setCart] = useState<CartProduct[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const parsed: unknown = savedCart ? JSON.parse(savedCart) : [];

      if (Array.isArray(parsed)) {
        const validCart = parsed.filter(
          (item): item is CartProduct =>
            item !== null &&
            typeof item === "object" &&
            Number.isFinite(item.id) &&
            typeof item.name === "string" &&
            Number.isFinite(item.price) &&
            Number.isFinite(item.oldPrice) &&
            typeof item.image === "string" &&
            Number.isFinite(item.quantity) &&
            item.quantity >= 1
        );

        setCart(validCart);
      }
    } catch {
      setCart([]);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      saveCart(cart);
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cart, loaded]);

  function updateQuantity(id: number, change: number) {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change),
            }
          : item
      )
    );
  }

  function removeProduct(id: number) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalSavings = cart.reduce(
    (sum, item) =>
      sum + Math.max(0, item.oldPrice - item.price) * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD")}`;

  if (!loaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="font-medium text-slate-500">
          Loading your cart...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              MRGadgetsBD
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-2 text-slate-500">
              Review your items before checkout.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
            <ShoppingCart size={17} className="text-blue-600" />
            {totalItems} {totalItems === 1 ? "Item" : "Items"}
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <ShoppingCart size={34} className="text-blue-600" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Your Cart Is Empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You haven&apos;t added any products yet. Explore our
              collection and find something you love.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Explore Products
              <ArrowLeft className="rotate-180" size={18} />
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Cart Items
                </h2>

                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm font-semibold text-red-500 transition hover:text-red-700"
                >
                  Clear Cart
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {cart.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <Link
                      href={`/products/${item.id}`}
                      className="flex h-28 w-full shrink-0 items-center justify-center rounded-2xl bg-slate-50 p-3 sm:h-28 sm:w-28"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        {item.category}
                      </p>

                      <Link
                        href={`/products/${item.id}`}
                        className="mt-1 block font-bold text-slate-900 transition hover:text-blue-600"
                      >
                        {item.name}
                      </Link>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-slate-900">
                          {formatPrice(item.price)}
                        </span>

                        {item.oldPrice > item.price && (
                          <span className="text-sm text-slate-400 line-through">
                            {formatPrice(item.oldPrice)}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex h-10 items-center rounded-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-full w-10 items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <Minus size={15} />
                          </button>

                          <span className="min-w-9 text-center text-sm font-bold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-full w-10 items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeProduct(item.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 transition hover:text-red-600"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="text-left sm:min-w-28 sm:text-right">
                      <p className="text-xs text-slate-400">
                        Item Total
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-slate-900">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-6">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                >
                  <ArrowLeft size={16} />
                  Continue Shopping
                </Link>
              </div>
            </section>

            <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-extrabold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Subtotal ({totalItems} items)
                  </span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Delivery</span>
                  <span className="font-semibold text-slate-600">
                    At checkout
                  </span>
                </div>

                {totalSavings > 0 && (
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-emerald-700">You save</span>
                    <span className="font-bold text-emerald-700">
                      -{formatPrice(totalSavings)}
                    </span>
                  </div>
                )}

                <div className="border-t border-dashed border-slate-200 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-900">
                      Total Price
                    </span>
                    <span className="text-2xl font-extrabold text-blue-600">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    Final delivery charges will be confirmed at checkout.
                  </p>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Proceed to Checkout
                <ArrowLeft className="rotate-180" size={18} />
              </Link>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="shrink-0 text-blue-600" size={21} />
                  <p className="text-xs leading-5 text-slate-500">
                    Secure shopping experience
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Truck className="shrink-0 text-blue-600" size={21} />
                  <p className="text-xs leading-5 text-slate-500">
                    Delivery details confirmed at checkout
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <PackageCheck className="shrink-0 text-blue-600" size={21} />
                  <p className="text-xs leading-5 text-slate-500">
                    Product support based on item policy
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
