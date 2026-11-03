
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Package,
    Search,
    ShoppingBag,
    Truck,
    CheckCircle2,
    Clock3,
    XCircle,
    Eye,
    ClipboardList,
} from "lucide-react";

type OrderStatus =
    | "Delivered"
    | "Processing"
    | "Shipped"
    | "Cancelled";

type Order = {
    id: string;
    date: string;
    items: string[];
    total: number;
    status: OrderStatus;
    payment: string;
};

const demoOrders: Order[] = [
    {
        id: "MRG-20261001",
        date: "01 Oct 2026",
        items: ["Premium Wireless Headphones"],
        total: 4500,
        status: "Delivered",
        payment: "Cash on Delivery",
    },
    {
        id: "MRG-20260924",
        date: "24 Sep 2026",
        items: ["Smart Watch Series"],
        total: 3200,
        status: "Processing",
        payment: "Cash on Delivery",
    },
    {
        id: "MRG-20260915",
        date: "15 Sep 2026",
        items: ["Portable Bluetooth Speaker", "Wireless Earbuds"],
        total: 5800,
        status: "Shipped",
        payment: "Cash on Delivery",
    },
    {
        id: "MRG-20260830",
        date: "30 Aug 2026",
        items: ["Precision Wireless Mouse"],
        total: 1500,
        status: "Cancelled",
        payment: "Cash on Delivery",
    },
];

const filters = [
    "All Orders",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
] as const;

type Filter = (typeof filters)[number];

function formatPrice(price: number) {
    return `৳${price.toLocaleString("en-BD")}`;
}

function StatusBadge({ status }: { status: OrderStatus }) {
    const styles: Record<OrderStatus, string> = {
        Delivered: "bg-emerald-50 text-emerald-700 border-emerald-100",
        Processing: "bg-amber-50 text-amber-700 border-amber-100",
        Shipped: "bg-blue-50 text-blue-700 border-blue-100",
        Cancelled: "bg-rose-50 text-rose-700 border-rose-100",
    };

    const Icon = {
        Delivered: CheckCircle2,
        Processing: Clock3,
        Shipped: Truck,
        Cancelled: XCircle,
    }[status];

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
        >
            <Icon size={14} />
            {status}
        </span>
    );
}

export default function OrdersPage() {
    const [activeFilter, setActiveFilter] = useState<Filter>("All Orders");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredOrders = demoOrders.filter((order) => {
        const matchesFilter =
            activeFilter === "All Orders" || order.status === activeFilter;

        const query = searchQuery.trim().toLowerCase();

        const matchesSearch =
            !query ||
            order.id.toLowerCase().includes(query) ||
            order.items.some((item) => item.toLowerCase().includes(query));

        return matchesFilter && matchesSearch;
    });

    const counts = {
        "All Orders": demoOrders.length,
        Processing: demoOrders.filter((order) => order.status === "Processing").length,
        Shipped: demoOrders.filter((order) => order.status === "Shipped").length,
        Delivered: demoOrders.filter((order) => order.status === "Delivered").length,
        Cancelled: demoOrders.filter((order) => order.status === "Cancelled").length,
    };

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
                {/* Breadcrumb */}
                <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                    <Link href="/" className="transition hover:text-blue-700">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/account" className="transition hover:text-blue-700">
                        My Account
                    </Link>
                    <span>/</span>
                    <span className="font-medium text-slate-900">My Orders</span>
                </div>

                {/* Heading */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <Link
                            href="/account"
                            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
                        >
                            <ArrowLeft size={16} />
                            Back to Dashboard
                        </Link>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                            My Orders
                        </h1>

                        <p className="mt-2 text-sm text-slate-500 sm:text-base">
                            View your purchases and keep track of your deliveries.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <ShoppingBag size={18} />
                        Shop More
                    </Link>
                </div>

                {/* Summary Cards */}
                <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <ClipboardList size={22} />
                        </div>
                        <p className="text-2xl font-bold text-slate-950">
                            {counts["All Orders"].toString().padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">Total Orders</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                            <Clock3 size={22} />
                        </div>
                        <p className="text-2xl font-bold text-slate-950">
                            {counts.Processing.toString().padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">Processing</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                            <Truck size={22} />
                        </div>
                        <p className="text-2xl font-bold text-slate-950">
                            {counts.Shipped.toString().padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">On the Way</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                            <CheckCircle2 size={22} />
                        </div>
                        <p className="text-2xl font-bold text-slate-950">
                            {counts.Delivered.toString().padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">Delivered</p>
                    </div>
                </section>

                {/* Orders Panel */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 p-5 sm:p-6">
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                            <div>
                                <h2 className="text-xl font-bold text-slate-950">
                                    Order History
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {filteredOrders.length}{" "}
                                    {filteredOrders.length === 1 ? "order" : "orders"} found
                                </p>
                            </div>

                            <div className="relative w-full lg:max-w-sm">
                                <Search
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search order ID or product..."
                                    aria-label="Search orders"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        {/* Filter Tabs */}
                        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                            {filters.map((filter) => (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${activeFilter === filter
                                            ? "bg-slate-950 text-white"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                        }`}
                                >
                                    {filter}
                                    <span
                                        className={`rounded-md px-1.5 py-0.5 text-xs ${activeFilter === filter
                                                ? "bg-white/15 text-white"
                                                : "bg-white text-slate-500"
                                            }`}
                                    >
                                        {counts[filter]}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Order List */}
                    {filteredOrders.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                            {filteredOrders.map((order) => (
                                <article
                                    key={order.id}
                                    className="p-5 transition hover:bg-slate-50/70 sm:p-6"
                                >
                                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                                        <div className="flex gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                                <Package size={23} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="break-all font-bold text-slate-950">
                                                    {order.id}
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Placed on {order.date}
                                                </p>

                                                <div className="mt-3 space-y-1">
                                                    {order.items.map((item) => (
                                                        <p
                                                            key={item}
                                                            className="text-sm text-slate-700"
                                                        >
                                                            {item}
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-4 xl:justify-end">
                                            <div>
                                                <p className="text-xs text-slate-400">Order Total</p>
                                                <p className="mt-1 text-lg font-bold text-slate-950">
                                                    {formatPrice(order.total)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="mb-2 text-xs text-slate-400">
                                                    Order Status
                                                </p>
                                                <StatusBadge status={order.status} />
                                            </div>

                                            <Link
                                                href={`/account/orders/${order.id}`}
                                                aria-label={`View order ${order.id}`}
                                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                            >
                                                <Eye size={17} />
                                                Details
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                        <p className="text-xs text-slate-500">
                                            Payment: {order.payment}
                                        </p>

                                        {order.status === "Delivered" && (
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                                                <CheckCircle2 size={14} />
                                                Successfully delivered
                                            </span>
                                        )}

                                        {order.status === "Shipped" && (
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
                                                <Truck size={14} />
                                                Your order is on the way
                                            </span>
                                        )}

                                        {order.status === "Processing" && (
                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
                                                <Clock3 size={14} />
                                                Preparing your order
                                            </span>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="px-5 py-16 text-center sm:px-8">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                <Package size={30} />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-slate-950">
                                No orders found
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                We could not find any orders matching your search. Try another
                                keyword or select a different filter.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery("");
                                    setActiveFilter("All Orders");
                                }}
                                className="mt-5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
                        <p className="text-xs leading-5 text-slate-500">
                            These are sample orders for frontend development. Real order
                            history, payment details and delivery updates will be connected
                            to the database during backend integration.
                        </p>
                    </div>
                </section>

                {/* Help Banner */}
                <section className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div>
                        <h3 className="font-bold text-slate-950">
                            Need help with an order?
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                            Contact our support team if you have any questions about a
                            purchase.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-700 hover:text-white"
                    >
                        Contact Support
                        <ArrowRight size={16} />
                    </Link>
                </section>
            </div>
        </main>
    );
}
