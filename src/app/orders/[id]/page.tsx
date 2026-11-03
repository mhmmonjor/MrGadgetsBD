
"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
    ArrowLeft,
    Package,
    MapPin,
    CreditCard,
    Truck,
    CheckCircle2,
    Clock,
    ShoppingBag,
    Phone,
    CalendarDays,
    Copy,
    RefreshCw,
} from "lucide-react";

type OrderItem = {
    id?: number | string;
    name?: string;
    category?: string;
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
    shipping?: number;
    discount?: number;
    paymentMethod?: string;
    payment?: string;
    paymentStatus?: string;
    status?: string;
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

    return parsed.toLocaleString("en-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

function getStatusStyle(status: string) {
    const value = status.toLowerCase();

    if (value === "delivered") {
        return "border-emerald-200 bg-emerald-50 text-emerald-700";
    }

    if (value === "cancelled" || value === "canceled") {
        return "border-red-200 bg-red-50 text-red-700";
    }

    if (value === "shipped") {
        return "border-blue-200 bg-blue-50 text-blue-700";
    }

    if (value === "confirmed" || value === "processing") {
        return "border-amber-200 bg-amber-50 text-amber-700";
    }

    return "border-slate-200 bg-slate-100 text-slate-700";
}

export default function OrderDetailsPage() {
    const params = useParams<{ id: string }>();
    const orderId = decodeURIComponent(String(params.id));

    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        try {
            const savedOrders = localStorage.getItem(ORDERS_KEY);
            const parsedOrders: Order[] = savedOrders
                ? JSON.parse(savedOrders)
                : [];

            const foundOrder = Array.isArray(parsedOrders)
                ? parsedOrders.find((item) => getOrderId(item) === orderId)
                : undefined;

            setOrder(foundOrder || null);
        } catch (error) {
            console.error("Order loading error:", error);
            setOrder(null);
        } finally {
            setLoading(false);
        }
    }, [orderId]);

    async function copyOrderId() {
        try {
            await navigator.clipboard.writeText(orderId);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Order ID copy করা যায়নি।");
        }
    }

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="text-center">
                    <RefreshCw
                        className="mx-auto animate-spin text-blue-600"
                        size={32}
                    />
                    <p className="mt-4 text-sm text-slate-500">
                        Loading order details...
                    </p>
                </div>
            </main>
        );
    }

    if (!order) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-16">
                <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <Package className="mx-auto mb-4 text-slate-400" size={48} />

                    <h1 className="text-2xl font-bold text-slate-900">
                        Order Not Found
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        এই অর্ডারটি পাওয়া যায়নি। অর্ডার নম্বরটি পরীক্ষা করো অথবা
                        Order History-তে ফিরে যাও।
                    </p>

                    <Link
                        href="/orders"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#071B3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                        <ArrowLeft size={17} />
                        Back to My Orders
                    </Link>
                </div>
            </main>
        );
    }

    const items = order.items || [];
    const status = order.status || "Pending";
    const normalizedStatus = status.toLowerCase();

    const payment =
        order.paymentMethod || order.payment || "Cash on Delivery";

    const subtotal = Number(
        order.subtotal ??
        items.reduce(
            (sum, item) =>
                sum + Number(item.price || 0) * Number(item.quantity || 1),
            0
        )
    );

    const shipping = Number(order.deliveryCharge ?? order.shipping ?? 0);
    const discount = Number(order.discount || 0);
    const total = Number(order.total ?? subtotal + shipping - discount);

    const customer = order.customer || {};

    const addressParts = [
        customer.address,
        customer.upazila,
        customer.district,
        customer.division,
    ].filter(Boolean);

    const address = addressParts.join(", ");

    const steps = [
        {
            title: "Order Placed",
            description: "Your order has been received.",
            done: true,
        },
        {
            title: "Confirmed",
            description: "Your order has been confirmed.",
            done: ["confirmed", "processing", "shipped", "delivered"].includes(
                normalizedStatus
            ),
        },
        {
            title: "Shipped",
            description: "Your order is on its way.",
            done: ["shipped", "delivered"].includes(normalizedStatus),
        },
        {
            title: "Delivered",
            description: "Your order has been delivered.",
            done: normalizedStatus === "delivered",
        },
    ];

    const isCancelled =
        normalizedStatus === "cancelled" ||
        normalizedStatus === "canceled";

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                <Link
                    href="/orders"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
                >
                    <ArrowLeft size={17} />
                    Back to My Orders
                </Link>

                {/* Order Header */}
                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Package size={17} />
                                Order Details
                            </div>

                            <h1 className="mt-3 break-all text-2xl font-bold tracking-tight text-[#071B3A] sm:text-3xl">
                                {getOrderId(order)}
                            </h1>

                            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                                <CalendarDays size={16} />
                                Placed on {formatDate(order.createdAt)}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <span
                                className={`rounded-full border px-4 py-2 text-sm font-semibold ${getStatusStyle(status)}`}
                            >
                                {status}
                            </span>

                            <button
                                type="button"
                                onClick={copyOrderId}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                <Copy size={15} />
                                {copied ? "Copied!" : "Copy Order ID"}
                            </button>
                        </div>
                    </div>
                </section>

                {/* Order Tracking */}
                {isCancelled ? (
                    <section className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
                        <h2 className="font-bold text-red-800">
                            Order Cancelled
                        </h2>
                        <p className="mt-1 text-sm text-red-700">
                            This order has been cancelled.
                        </p>
                    </section>
                ) : (
                    <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <h2 className="text-lg font-bold text-slate-950">
                            Order Tracking
                        </h2>

                        <div className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-4">
                            {steps.map((step) => (
                                <div key={step.title}>
                                    <div className="flex items-center gap-2">
                                        {step.done ? (
                                            <CheckCircle2
                                                size={24}
                                                className="shrink-0 text-emerald-600"
                                            />
                                        ) : (
                                            <Clock
                                                size={24}
                                                className="shrink-0 text-slate-300"
                                            />
                                        )}

                                        <span
                                            className={`text-sm font-semibold ${step.done
                                                    ? "text-slate-900"
                                                    : "text-slate-400"
                                                }`}
                                        >
                                            {step.title}
                                        </span>
                                    </div>

                                    <p className="mt-3 text-xs leading-5 text-slate-500">
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="mt-6 grid gap-6 lg:grid-cols-3">

                    {/* Left Column */}
                    <section className="space-y-6 lg:col-span-2">

                        {/* Products */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                            <h2 className="text-lg font-bold text-slate-950">
                                Items in Your Order
                            </h2>

                            <div className="mt-5 divide-y divide-slate-100">
                                {items.map((item, index) => (
                                    <div
                                        key={`${item.id || item.name || "item"}-${index}`}
                                        className="flex gap-4 py-5 first:pt-0 last:pb-0"
                                    >
                                        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-100">
                                            {item.image ? (
                                                <Image
                                                    src={item.image}
                                                    alt={item.name || "Product"}
                                                    fill
                                                    sizes="80px"
                                                    unoptimized
                                                    className="object-contain p-2"
                                                />
                                            ) : (
                                                <Package size={28} className="text-slate-400" />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold text-slate-900">
                                                {item.name || "Product"}
                                            </p>

                                            {item.category && (
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {item.category}
                                                </p>
                                            )}

                                            <p className="mt-2 text-sm text-slate-500">
                                                Qty: {item.quantity || 1}
                                            </p>
                                        </div>

                                        <p className="whitespace-nowrap text-sm font-bold text-slate-950">
                                            {money(
                                                Number(item.price || 0) *
                                                Number(item.quantity || 1)
                                            )}
                                        </p>
                                    </div>
                                ))}

                                {items.length === 0 && (
                                    <p className="py-5 text-sm text-slate-500">
                                        Product details are unavailable.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Delivery Address */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-slate-950">
                                        Delivery Address
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Shipping information
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 space-y-3 text-sm text-slate-600">
                                {customer.name && (
                                    <p className="font-semibold text-slate-900">
                                        {customer.name}
                                    </p>
                                )}

                                {customer.phone && (
                                    <p className="flex items-center gap-2">
                                        <Phone size={15} />
                                        {customer.phone}
                                    </p>
                                )}

                                {address ? (
                                    <p className="leading-7">{address}</p>
                                ) : (
                                    <p className="text-slate-400">
                                        Address details are unavailable for this order.
                                    </p>
                                )}

                                {(customer.division ||
                                    customer.district ||
                                    customer.upazila) && (
                                        <p className="text-xs text-slate-400">
                                            Bangladesh
                                        </p>
                                    )}
                            </div>
                        </div>
                    </section>

                    {/* Right Column */}
                    <aside className="space-y-6">

                        {/* Summary */}
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <h2 className="text-lg font-bold text-slate-950">
                                Order Summary
                            </h2>

                            <div className="mt-5 space-y-4 text-sm">
                                <div className="flex justify-between gap-3 text-slate-600">
                                    <span>Subtotal</span>
                                    <span>{money(subtotal)}</span>
                                </div>

                                <div className="flex justify-between gap-3 text-slate-600">
                                    <span>Delivery Fee</span>
                                    <span>
                                        {order.deliveryCharge == null &&
                                            order.shipping == null
                                            ? "To be confirmed"
                                            : money(shipping)}
                                    </span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between gap-3 text-emerald-700">
                                        <span>Discount</span>
                                        <span>-{money(discount)}</span>
                                    </div>
                                )}

                                <div className="border-t border-dashed border-slate-200 pt-4">
                                    <div className="flex justify-between gap-3 text-base font-bold text-slate-950">
                                        <span>Total</span>
                                        <span>{money(total)}</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Payment */}
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <h2 className="text-lg font-bold text-slate-950">
                                Payment Information
                            </h2>

                            <div className="mt-4 flex items-start gap-3">
                                <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
                                    <CreditCard size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        {payment}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Payment status: {order.paymentStatus || "Pending"}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Support */}
                        <section className="rounded-3xl bg-[#071B3A] p-6 text-white">
                            <Truck size={27} className="text-blue-300" />

                            <h2 className="mt-4 text-lg font-bold">
                                Need help with your order?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-300">
                                Contact our support team if you have questions about your delivery.
                            </p>

                            <Link
                                href="/contact"
                                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-100"
                            >
                                <ShoppingBag size={17} />
                                Contact Support
                            </Link>
                        </section>
                    </aside>
                </div>

                {/* Bottom Actions */}
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        href="/orders"
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                        <ArrowLeft size={16} className="mr-2" />
                        Back to Orders
                    </Link>

                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                        Continue Shopping
                    </Link>
                </div>

                <p className="mt-8 text-center text-xs text-slate-400">
                    MRGadgetsBD · Order information stored in this browser for demo purposes.
                </p>
            </div>
        </main>
    );
}
