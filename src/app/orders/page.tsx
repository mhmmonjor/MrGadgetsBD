
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Package,
  Search,
  ShoppingBag,
  ArrowRight,
  CalendarDays,
  RefreshCw,
  ClipboardList,
  ChevronRight,
} from "lucide-react";

type OrderItem = {
  id?: number | string;
  name?: string;
  price?: number;
  quantity?: number;
  image?: string;
};

type OrderCustomer = {
  name?: string;
  phone?: string;
  address?: string;
  division?: string;
  district?: string;
  upazila?: string;
};

type Order = {
  id?: string | number;
  orderId?: string | number;
  reference?: string | number;
  customer?: OrderCustomer;
  items?: OrderItem[];
  subtotal?: number;
  total?: number;
  deliveryCharge?: number | null;
  status?: string;
  paymentMethod?: string;
  createdAt?: string;
};

const ORDERS_KEY = "mrgadgets-orders";

const money = (amount: number) =>
  `৳${Number(amount || 0).toLocaleString("en-BD")}`;

function getOrderId(order: Order) {
  return String(order.id ?? order.orderId ?? order.reference ?? "");
}

function formatDate(date?: string) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }

  return parsed.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getStatusStyle(status: string) {
  const value = status.toLowerCase();

  if (value === "delivered") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }

  if (value === "cancelled" || value === "canceled") {
    return "bg-red-50 text-red-700 border-red-200";
  }

  if (value === "shipped") {
    return "bg-blue-50 text-blue-700 border-blue-200";
  }

  if (value === "confirmed" || value === "processing") {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }

  return "bg-slate-100 text-slate-700 border-slate-200";
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem(ORDERS_KEY);
      const parsedOrders = savedOrders
        ? JSON.parse(savedOrders)
        : [];

      if (Array.isArray(parsedOrders)) {
        setOrders(parsedOrders);
      }
    } catch (error) {
      console.error("Orders loading error:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return orders;

    return orders.filter((order) => {
      const orderId = getOrderId(order).toLowerCase();
      const customerName = (order.customer?.name || "").toLowerCase();
      const status = (order.status || "Pending").toLowerCase();

      return (
        orderId.includes(query) ||
        customerName.includes(query) ||
        status.includes(query)
      );
    });
  }, [orders, search]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <RefreshCw
            size={32}
            className="mx-auto animate-spin text-blue-700"
          />
          <p className="mt-4 text-sm text-slate-500">
            Loading your orders...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
            <ClipboardList size={18} />
            MY ACCOUNT
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#071B3A] sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Track your purchases and view your order details.
          </p>
        </div>

        {/* Order Summary */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Package size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Orders</p>
                <p className="text-2xl font-bold text-[#071B3A]">
                  {orders.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <ShoppingBag size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Products</p>
                <p className="text-2xl font-bold text-[#071B3A]">
                  {orders.reduce(
                    (sum, order) =>
                      sum +
                      (order.items || []).reduce(
                        (itemSum, item) =>
                          itemSum + Number(item.quantity || 1),
                        0
                      ),
                    0
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID, customer or status..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-5">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, index) => {
              const orderId = getOrderId(order);
              const items = order.items || [];
              const total = Number(
                order.total ??
                  order.subtotal ??
                  items.reduce(
                    (sum, item) =>
                      sum +
                      Number(item.price || 0) *
                        Number(item.quantity || 1),
                    0
                  )
              );

              const status = order.status || "Pending";

              return (
                <section
                  key={`${orderId || "order"}-${index}`}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  {/* Order Top */}
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-7">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Order ID
                      </p>
                      <h2 className="mt-1 break-all text-lg font-bold text-[#071B3A]">
                        {orderId || "ID unavailable"}
                      </h2>
                      <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full border px-4 py-2 text-xs font-semibold ${getStatusStyle(status)}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Order Products */}
                  <div className="p-5 sm:px-7">
                    <div className="space-y-4">
                      {items.slice(0, 2).map((item, itemIndex) => (
                        <div
                          key={`${item.id || item.name || "item"}-${itemIndex}`}
                          className="flex items-center gap-4"
                        >
                          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.name || "Product"}
                                fill
                                sizes="64px"
                                unoptimized
                                className="object-contain p-2"
                              />
                            ) : (
                              <Package
                                size={24}
                                className="text-slate-400"
                              />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-slate-800">
                              {item.name || "Product"}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Quantity: {item.quantity || 1}
                            </p>
                          </div>

                          <p className="whitespace-nowrap text-sm font-bold text-slate-800">
                            {money(
                              Number(item.price || 0) *
                                Number(item.quantity || 1)
                            )}
                          </p>
                        </div>
                      ))}

                      {items.length > 2 && (
                        <p className="text-xs font-medium text-blue-700">
                          + {items.length - 2} more product(s)
                        </p>
                      )}

                      {items.length === 0 && (
                        <p className="text-sm text-slate-400">
                          Product information unavailable.
                        </p>
                      )}
                    </div>

                    {/* Order Bottom */}
                    <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-xs text-slate-500">
                          Order Total
                        </p>
                        <p className="mt-1 text-xl font-bold text-[#071B3A]">
                          {money(total)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {order.paymentMethod || "Cash on Delivery"}
                        </p>
                      </div>

                      <Link
                        href={`/orders/${encodeURIComponent(orderId)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#071B3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                      >
                        View Details
                        <ChevronRight size={17} />
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                {search ? (
                  <Search size={30} />
                ) : (
                  <Package size={30} />
                )}
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#071B3A]">
                {search ? "No Orders Found" : "No Orders Yet"}
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                {search
                  ? "No orders match your search. Try another Order ID or status."
                  : "You haven't placed any orders yet. Explore our collection and find something you love."}
              </p>

              {!search && (
                <Link
                  href="/products"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Start Shopping
                  <ArrowRight size={17} />
                </Link>
              )}
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          MRGadgetsBD · Your order information is stored in this browser for demo purposes.
        </p>
      </div>
    </main>
  );
}
