
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  MapPin,
  Phone,
  ShoppingBag,
  ArrowRight,
  Copy,
  House,
  ShieldCheck,
} from "lucide-react";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type Customer = {
  fullName?: string;
  phone?: string;
  email?: string;
  division?: string;
  district?: string;
  upazila?: string;
  address?: string;
  note?: string;
};

type Order = {
  orderId?: string;
  customer?: Customer;
  items?: OrderItem[];
  subtotal?: number;
  total?: number;
  deliveryCharge?: number | null;
  paymentMethod?: string;
  status?: string;
  createdAt?: string;
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("mrgadgets-last-order");

      if (savedOrder) {
        const parsed: unknown = JSON.parse(savedOrder);

        if (
          parsed !== null &&
          typeof parsed === "object" &&
          "orderId" in parsed
        ) {
          setOrder(parsed as Order);
        }
      }
    } catch {
      setOrder(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  async function copyOrderId() {
    if (!order?.orderId) return;

    try {
      await navigator.clipboard.writeText(order.orderId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(`তোমার Order ID: ${order.orderId}`);
    }
  }

  if (!loaded) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <p className="font-medium text-slate-500">
          Order details loading...
        </p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <Package size={52} className="text-slate-400" />

        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
          No Order Found
        </h1>

        <p className="mt-2 max-w-md text-slate-500">
          এই ব্রাউজারে কোনো সাম্প্রতিক অর্ডারের তথ্য পাওয়া যায়নি।
          পণ্য নির্বাচন করে আবার Checkout করতে পারো।
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
        >
          Browse Products
          <ArrowRight size={18} />
        </Link>
      </main>
    );
  }

  const customer = order.customer ?? {};
  const items = Array.isArray(order.items) ? order.items : [];

  const subtotal =
    typeof order.subtotal === "number" ? order.subtotal : 0;

  const deliveryAddress = [
    customer.address,
    customer.upazila,
    customer.district,
    customer.division,
  ]
    .filter((part) => typeof part === "string" && part.trim())
    .join(", ");

  const paymentMethod =
    order.paymentMethod === "cod"
      ? "Cash on Delivery"
      : order.paymentMethod ?? "Not specified";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-black tracking-tight text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShoppingBag size={20} />
            </span>
            MRGadgetsBD
          </Link>
        </div>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-10 text-center text-white sm:px-10 sm:py-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 shadow-lg">
              <CheckCircle2 size={46} strokeWidth={1.8} />
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.22em] text-blue-100">
              Order Confirmation
            </p>

            <h1 className="mt-2 text-3xl font-black sm:text-4xl">
              Order Placed!
            </h1>

            <p className="mx-auto mt-3 max-w-lg leading-7 text-blue-50">
              ধন্যবাদ,{" "}
              <span className="font-extrabold text-white">
                {customer.fullName || "Customer"}
              </span>
              ! তোমার অর্ডারটি এই ব্রাউজারে সংরক্ষিত হয়েছে।
            </p>
          </div>

          <div className="p-5 sm:p-8">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Order Reference
                  </p>

                  <p className="mt-2 break-all text-lg font-extrabold text-slate-900">
                    {order.orderId || "Not available"}
                  </p>
                </div>

                {order.orderId && (
                  <button
                    type="button"
                    onClick={copyOrderId}
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
                  >
                    <Copy size={16} />
                    {copied ? "Copied!" : "Copy ID"}
                  </button>
                )}
              </div>

              <div className="mt-5 grid gap-4 border-t border-blue-100 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">
                    Product Total
                  </p>
                  <p className="mt-1 text-2xl font-black text-blue-700">
                    ৳{subtotal.toLocaleString("en-BD")}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Payment Method
                  </p>
                  <p className="mt-2 font-bold text-slate-900">
                    {paymentMethod}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-extrabold text-slate-900">
                Delivery Details
              </h2>

              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-500">
                      Delivery Address
                    </p>

                    <p className="mt-1 break-words font-bold leading-6 text-slate-900">
                      {deliveryAddress || "Address not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Phone size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-500">
                      Contact Number
                    </p>

                    <p className="mt-1 break-words font-bold text-slate-900">
                      {customer.phone || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-100 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Package size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-500">
                      Ordered Products
                    </p>

                    <div className="mt-3 space-y-3">
                      {items.map((item, index) => (
                        <div
                          key={`${item.id}-${index}`}
                          className="flex items-center gap-3"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-contain"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-sm font-bold text-slate-800">
                              {item.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <p className="shrink-0 text-sm font-extrabold text-slate-900">
                            ৳
                            {(item.price * item.quantity).toLocaleString("en-BD")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <ShieldCheck
                size={22}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div>
                <p className="font-bold text-emerald-900">
                  Thank you for shopping with us!
                </p>

                <p className="mt-1 text-sm leading-6 text-emerald-800">
                  তোমার অর্ডারের তথ্য এই ব্রাউজারে রাখা হয়েছে।
                  এটি এখনো Backend বা Database-এ পাঠানো হয়নি।
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
              >
                <ShoppingBag size={19} />
                Continue Shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <House size={19} />
                Home Page
              </Link>
            </div>

            {order.createdAt && (
              <p className="mt-6 text-center text-xs text-slate-400">
                Order date:{" "}
                {new Date(order.createdAt).toLocaleString("en-BD")}
              </p>
            )}
          </div>
        </section>

        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          MRGadgetsBD · INNOVATING YOUR LIFESTYLE
        </p>
      </div>
    </main>
  );
}
