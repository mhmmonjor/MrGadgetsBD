
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Package,
    ShoppingBag,
    Heart,
    MapPin,
    UserRound,
    ShieldCheck,
    Clock3,
    CreditCard,
    Settings,
    Headphones,
} from "lucide-react";

const quickLinks = [
    {
        title: "My Orders",
        description: "Track and manage your purchases",
        href: "/account/orders",
        icon: Package,
    },
    {
        title: "My Profile",
        description: "Update your personal information",
        href: "/account/profile",
        icon: UserRound,
    },
    {
        title: "Saved Addresses",
        description: "Manage your delivery addresses",
        href: "/account/addresses",
        icon: MapPin,
    },
    {
        title: "My Wishlist",
        description: "Your favourite gadgets in one place",
        href: "/wishlist",
        icon: Heart,
    },
    {
        title: "Change Password",
        description: "Keep your account secure",
        href: "/account/change-password",
        icon: ShieldCheck,
    },
    {
        title: "Help & Support",
        description: "We are here whenever you need us",
        href: "/contact",
        icon: Headphones,
    },
];

const recentOrders = [
    {
        id: "#MRG-20261001",
        product: "Premium Wireless Headphones",
        date: "01 Oct 2026",
        amount: "৳4,500",
        status: "Delivered",
    },
    {
        id: "#MRG-20260924",
        product: "Smart Watch Series",
        date: "24 Sep 2026",
        amount: "৳3,200",
        status: "Processing",
    },
];

export default function AccountPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
                {/* Page Heading */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                            <Link href="/" className="transition hover:text-blue-700">
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-slate-800">My Account</span>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                            My Account
                        </h1>

                        <p className="mt-2 text-sm text-slate-500 sm:text-base">
                            Manage your orders, profile and preferences.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <ShoppingBag size={18} />
                        Continue Shopping
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

                {/* Welcome Banner */}
                <section className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-blue-950 to-blue-800 p-6 text-white shadow-lg sm:p-9">
                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-2 -top-8 h-48 w-48 rounded-full border border-white/10" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                                <ShieldCheck size={14} />
                                YOUR PERSONAL SPACE
                            </div>

                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Welcome back!
                            </h2>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                                Everything you need to manage your MRGadgetsBD shopping
                                experience, all in one place.
                            </p>
                        </div>

                        <Link
                            href="/account/profile"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
                        >
                            Edit Profile
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                {/* Account Statistics */}
                <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Package size={23} />
                            </div>
                            <span className="text-xs font-medium text-slate-400">
                                ALL TIME
                            </span>
                        </div>
                        <p className="text-3xl font-bold text-slate-950">08</p>
                        <p className="mt-1 text-sm text-slate-500">Total Orders</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                                <ShoppingBag size={23} />
                            </div>
                            <Clock3 size={18} className="text-slate-300" />
                        </div>
                        <p className="text-3xl font-bold text-slate-950">01</p>
                        <p className="mt-1 text-sm text-slate-500">Active Orders</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                                <Heart size={23} />
                            </div>
                            <ArrowUpRight size={18} className="text-slate-300" />
                        </div>
                        <p className="text-3xl font-bold text-slate-950">05</p>
                        <p className="mt-1 text-sm text-slate-500">Wishlist Items</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                                <CreditCard size={23} />
                            </div>
                            <span className="text-xs font-medium text-slate-400">
                                LIFETIME
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-slate-950">৳24,500</p>
                        <p className="mt-1 text-sm text-slate-500">Total Spent</p>
                    </div>
                </section>

                {/* Quick Links */}
                <section className="mb-10">
                    <div className="mb-5 flex items-end justify-between gap-4">
                        <div>
                            <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
                                Account Overview
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Quick access to everything you need.
                            </p>
                        </div>

                        <Settings size={21} className="text-slate-400" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {quickLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-blue-700 group-hover:text-white">
                                        <Icon size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold text-slate-900">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                                            {item.description}
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={18}
                                        className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-700"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Recent Orders */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
                        <div>
                            <h2 className="text-xl font-bold text-slate-950">
                                Recent Orders
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Keep track of your latest purchases.
                            </p>
                        </div>

                        <Link
                            href="/account/orders"
                            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                        >
                            View All Orders
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {recentOrders.map((order) => (
                            <div
                                key={order.id}
                                className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                        <Package size={21} />
                                    </div>

                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {order.product}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {order.id} · {order.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                                    <div>
                                        <p className="font-bold text-slate-950">{order.amount}</p>
                                        <span
                                            className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${order.status === "Delivered"
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : "bg-amber-50 text-amber-700"
                                                }`}
                                        >
                                            {order.status}
                                        </span>
                                    </div>

                                    <Link
                                        href="/account/orders"
                                        aria-label={`View order ${order.id}`}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
                        <p className="text-xs leading-5 text-slate-500">
                            Demo account data is displayed here for frontend development.
                            Your actual profile and order history will be connected to the
                            database during backend integration.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
