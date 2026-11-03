
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    UserRound,
    Mail,
    Phone,
    CalendarDays,
    MapPin,
    ShieldCheck,
    Save,
    CheckCircle2,
    Camera,
} from "lucide-react";

export default function ProfilePage() {
    const [profile, setProfile] = useState({
        firstName: "Customer",
        lastName: "",
        email: "",
        phone: "",
        birthDate: "",
        address: "",
        city: "Dhaka",
    });

    const [message, setMessage] = useState("");

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage("");
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            localStorage.setItem("mrgadgets-profile", JSON.stringify(profile));
            setMessage("Your profile has been saved on this device.");
        } catch {
            setMessage("Unable to save your profile. Please try again.");
        }
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
                {/* Breadcrumb */}
                <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
                    <Link href="/" className="transition hover:text-blue-700">
                        Home
                    </Link>
                    <span>/</span>
                    <Link
                        href="/account"
                        className="transition hover:text-blue-700"
                    >
                        My Account
                    </Link>
                    <span>/</span>
                    <span className="font-medium text-slate-900">My Profile</span>
                </div>

                {/* Heading */}
                <div className="mb-8">
                    <Link
                        href="/account"
                        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        Manage your personal information and keep your account up to date.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]">
                    {/* Profile Sidebar */}
                    <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="h-24 bg-linear-to-r from-slate-950 via-blue-950 to-blue-700" />

                        <div className="px-6 pb-6">
                            <div className="-mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-blue-50 text-blue-700 shadow-sm">
                                <UserRound size={36} />
                            </div>

                            <h2 className="mt-4 text-xl font-bold text-slate-950">
                                {`${profile.firstName} ${profile.lastName}`.trim() ||
                                    "Your Name"}
                            </h2>

                            <p className="mt-1 break-all text-sm text-slate-500">
                                {profile.email || "Add your email address"}
                            </p>

                            <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
                                <ShieldCheck size={19} />
                                <span className="font-medium">Account Profile</span>
                            </div>

                            <div className="mt-6 border-t border-slate-100 pt-5">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Account Settings
                                </p>

                                <nav className="mt-3 space-y-1">
                                    <Link
                                        href="/account"
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-700"
                                    >
                                        <UserRound size={18} />
                                        Account Overview
                                    </Link>

                                    <Link
                                        href="/account/orders"
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-700"
                                    >
                                        <CalendarDays size={18} />
                                        My Orders
                                    </Link>

                                    <Link
                                        href="/account/addresses"
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-700"
                                    >
                                        <MapPin size={18} />
                                        Saved Addresses
                                    </Link>
                                </nav>
                            </div>
                        </div>
                    </aside>

                    {/* Profile Form */}
                    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 p-5 sm:p-7">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                    <UserRound size={22} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-slate-950 sm:text-xl">
                                        Personal Information
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Update the details associated with your account.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-5 sm:p-7">
                            <div className="mb-7">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Profile Photo
                                </label>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                        <UserRound size={30} />
                                    </div>

                                    <div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setMessage(
                                                    "Profile photo upload will be available after backend integration."
                                                )
                                            }
                                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
                                        >
                                            <Camera size={16} />
                                            Change Photo
                                        </button>

                                        <p className="mt-2 text-xs text-slate-400">
                                            Photo upload will be enabled later.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="firstName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        First Name
                                    </label>
                                    <input
                                        id="firstName"
                                        name="firstName"
                                        value={profile.firstName}
                                        onChange={handleChange}
                                        required
                                        maxLength={60}
                                        placeholder="Enter your first name"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="lastName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Last Name
                                    </label>
                                    <input
                                        id="lastName"
                                        name="lastName"
                                        value={profile.lastName}
                                        onChange={handleChange}
                                        maxLength={60}
                                        placeholder="Enter your last name"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={profile.email}
                                            onChange={handleChange}
                                            maxLength={254}
                                            placeholder="you@example.com"
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            value={profile.phone}
                                            onChange={handleChange}
                                            maxLength={20}
                                            placeholder="+880 1XXX-XXXXXX"
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="birthDate"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Date of Birth
                                    </label>
                                    <div className="relative">
                                        <CalendarDays
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="birthDate"
                                            name="birthDate"
                                            type="date"
                                            value={profile.birthDate}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="address"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Street Address
                                    </label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={profile.address}
                                        onChange={handleChange}
                                        maxLength={500}
                                        rows={3}
                                        placeholder="House, road, area and other address details"
                                        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="city"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        City
                                    </label>
                                    <div className="relative">
                                        <MapPin
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="city"
                                            name="city"
                                            value={profile.city}
                                            onChange={handleChange}
                                            maxLength={100}
                                            placeholder="Enter your city"
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>
                            </div>

                            {message && (
                                <div
                                    role="status"
                                    className="mt-6 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800"
                                >
                                    <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                                    <p>{message}</p>
                                </div>
                            )}

                            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                                <Link
                                    href="/account"
                                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                                >
                                    <Save size={17} />
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </section>
                </div>

                <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                    Your profile information is currently saved in this browser only.
                    Secure account syncing will be added during backend integration.
                </p>
            </div>
        </main>
    );
}
