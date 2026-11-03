
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Plus,
    Home,
    Building2,
    Pencil,
    Trash2,
    Check,
    X,
    Phone,
    UserRound,
    MapPinned,
    Star,
    ShieldCheck,
} from "lucide-react";

type Address = {
    id: string;
    fullName: string;
    phone: string;
    label: "Home" | "Office" | "Other";
    address: string;
    area: string;
    city: string;
    postalCode: string;
    isDefault: boolean;
};

const initialAddresses: Address[] = [
    {
        id: "address-1",
        fullName: "Your Name",
        phone: "",
        label: "Home",
        address: "",
        area: "",
        city: "Dhaka",
        postalCode: "",
        isDefault: true,
    },
    {
        id: "address-2",
        fullName: "Your Name",
        phone: "",
        label: "Office",
        address: "",
        area: "",
        city: "Dhaka",
        postalCode: "",
        isDefault: false,
    },
];

const emptyAddress: Omit<Address, "id" | "isDefault"> = {
    fullName: "",
    phone: "",
    label: "Home",
    address: "",
    area: "",
    city: "",
    postalCode: "",
};

export default function AddressesPage() {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState(emptyAddress);
    const [message, setMessage] = useState("");

    useEffect(() => {
        try {
            const saved = localStorage.getItem("mrgadgets-addresses");

            if (saved) {
                const parsed: unknown = JSON.parse(saved);

                if (
                    Array.isArray(parsed) &&
                    parsed.every(
                        (item) =>
                            item &&
                            typeof item.id === "string" &&
                            typeof item.fullName === "string" &&
                            typeof item.phone === "string" &&
                            typeof item.address === "string" &&
                            typeof item.area === "string" &&
                            typeof item.city === "string" &&
                            typeof item.postalCode === "string" &&
                            ["Home", "Office", "Other"].includes(item.label) &&
                            typeof item.isDefault === "boolean"
                    )
                ) {
                    setAddresses(parsed as Address[]);
                } else {
                    setAddresses([]);
                }
            } else {
                setAddresses(initialAddresses);
            }
        } catch {
            setAddresses(initialAddresses);
        }

        setLoaded(true);
    }, []);

    function saveAddresses(nextAddresses: Address[]) {
        setAddresses(nextAddresses);

        try {
            localStorage.setItem(
                "mrgadgets-addresses",
                JSON.stringify(nextAddresses)
            );
            setMessage("Your addresses have been saved successfully.");
        } catch {
            setMessage(
                "Could not save addresses in this browser. Please try again."
            );
        }
    }

    function openAddForm() {
        setEditingId(null);
        setForm(emptyAddress);
        setMessage("");
        setShowForm(true);
    }

    function openEditForm(address: Address) {
        setEditingId(address.id);
        setForm({
            fullName: address.fullName,
            phone: address.phone,
            label: address.label,
            address: address.address,
            area: address.area,
            city: address.city,
            postalCode: address.postalCode,
        });
        setMessage("");
        setShowForm(true);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const cleaned = {
            ...form,
            fullName: form.fullName.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            area: form.area.trim(),
            city: form.city.trim(),
            postalCode: form.postalCode.trim(),
        };

        if (
            !cleaned.fullName ||
            !cleaned.phone ||
            !cleaned.address ||
            !cleaned.area ||
            !cleaned.city
        ) {
            setMessage("Please fill in all required fields.");
            return;
        }

        if (!/^[0-9+\-()\s]{7,20}$/.test(cleaned.phone)) {
            setMessage("Please enter a valid phone number.");
            return;
        }

        let nextAddresses: Address[];

        if (editingId) {
            nextAddresses = addresses.map((item) =>
                item.id === editingId ? { ...item, ...cleaned } : item
            );
        } else {
            const newAddress: Address = {
                id: `address-${Date.now()}`,
                ...cleaned,
                isDefault: addresses.length === 0,
            };

            nextAddresses = [...addresses, newAddress];
        }

        saveAddresses(nextAddresses);
        setShowForm(false);
        setEditingId(null);
    }

    function setDefault(id: string) {
        const nextAddresses = addresses.map((item) => ({
            ...item,
            isDefault: item.id === id,
        }));

        saveAddresses(nextAddresses);
    }

    function deleteAddress(id: string) {
        const target = addresses.find((item) => item.id === id);

        if (!target) return;

        const confirmed = window.confirm(
            `Delete the ${target.label} address for ${target.fullName}?`
        );

        if (!confirmed) return;

        let nextAddresses = addresses.filter((item) => item.id !== id);

        if (target.isDefault && nextAddresses.length > 0) {
            nextAddresses = nextAddresses.map((item, index) => ({
                ...item,
                isDefault: index === 0,
            }));
        }

        saveAddresses(nextAddresses);
    }

    function updateField(
        field: keyof typeof emptyAddress,
        value: string
    ) {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    if (!loaded) {
        return (
            <main className="flex min-h-[50vh] items-center justify-center bg-slate-50">
                <p className="text-sm text-slate-500">Loading your addresses...</p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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
                    <span className="font-medium text-slate-900">
                        Saved Addresses
                    </span>
                </div>

                {/* Page Heading */}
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
                            Saved Addresses
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                            Manage your delivery addresses for a faster checkout.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddForm}
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Add New Address
                    </button>
                </div>

                {/* Information Banner */}
                <div className="mb-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                        <ShieldCheck size={21} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-slate-900">
                            Your delivery details
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                            Set a default address to make future checkout easier. You can
                            change it whenever you need to.
                        </p>
                    </div>
                </div>

                {/* Feedback Message */}
                {message && !showForm && (
                    <div
                        role="status"
                        className="mb-6 flex items-start gap-2 rounded-xl border border-blue-100 bg-white p-4 text-sm text-blue-800"
                    >
                        <Check size={18} className="mt-0.5 shrink-0" />
                        <p>{message}</p>
                        <button
                            type="button"
                            aria-label="Dismiss message"
                            onClick={() => setMessage("")}
                            className="ml-auto text-slate-400 hover:text-slate-700"
                        >
                            <X size={17} />
                        </button>
                    </div>
                )}

                {/* Add / Edit Form */}
                {showForm && (
                    <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                            <div>
                                <h2 className="text-lg font-bold text-slate-950">
                                    {editingId ? "Edit Address" : "Add New Address"}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Enter the details where you want your order delivered.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    setMessage("");
                                }}
                                aria-label="Close address form"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-5 sm:p-6">
                            <div className="mb-6">
                                <label className="mb-3 block text-sm font-semibold text-slate-700">
                                    Address Type
                                </label>

                                <div className="grid grid-cols-3 gap-3">
                                    {(["Home", "Office", "Other"] as const).map((label) => {
                                        const Icon =
                                            label === "Home"
                                                ? Home
                                                : label === "Office"
                                                    ? Building2
                                                    : MapPin;

                                        return (
                                            <button
                                                key={label}
                                                type="button"
                                                onClick={() => updateField("label", label)}
                                                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${form.label === label
                                                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-600/10"
                                                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                                                    }`}
                                            >
                                                <Icon size={17} />
                                                {label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="fullName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Full Name *
                                    </label>
                                    <div className="relative">
                                        <UserRound
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="fullName"
                                            required
                                            maxLength={100}
                                            value={form.fullName}
                                            onChange={(event) =>
                                                updateField("fullName", event.target.value)
                                            }
                                            placeholder="Enter recipient name"
                                            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Phone Number *
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="phone"
                                            type="tel"
                                            required
                                            maxLength={20}
                                            value={form.phone}
                                            onChange={(event) =>
                                                updateField("phone", event.target.value)
                                            }
                                            placeholder="01XXXXXXXXX"
                                            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="address"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        House, Road & Street Address *
                                    </label>
                                    <textarea
                                        id="address"
                                        required
                                        maxLength={500}
                                        rows={3}
                                        value={form.address}
                                        onChange={(event) =>
                                            updateField("address", event.target.value)
                                        }
                                        placeholder="House number, road number, building or street"
                                        className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="area"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Area / Thana *
                                    </label>
                                    <input
                                        id="area"
                                        required
                                        maxLength={100}
                                        value={form.area}
                                        onChange={(event) =>
                                            updateField("area", event.target.value)
                                        }
                                        placeholder="e.g. Uttara, Mirpur"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="city"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        City / District *
                                    </label>
                                    <input
                                        id="city"
                                        required
                                        maxLength={100}
                                        value={form.city}
                                        onChange={(event) =>
                                            updateField("city", event.target.value)
                                        }
                                        placeholder="e.g. Dhaka"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="postalCode"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Postal Code (Optional)
                                    </label>
                                    <input
                                        id="postalCode"
                                        maxLength={20}
                                        value={form.postalCode}
                                        onChange={(event) =>
                                            updateField("postalCode", event.target.value)
                                        }
                                        placeholder="Enter postal code"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                            </div>

                            {message && (
                                <p role="alert" className="mt-5 text-sm text-rose-600">
                                    {message}
                                </p>
                            )}

                            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setMessage("");
                                    }}
                                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    <Check size={17} />
                                    {editingId ? "Update Address" : "Save Address"}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {/* Address List */}
                <section>
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-xl font-bold text-slate-950">
                                Your Addresses
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                {addresses.length} saved{" "}
                                {addresses.length === 1 ? "address" : "addresses"}
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 text-xs font-medium text-slate-400 sm:flex">
                            <ShieldCheck size={16} />
                            Delivery information
                        </div>
                    </div>

                    {addresses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {addresses.map((address) => {
                                const Icon =
                                    address.label === "Home"
                                        ? Home
                                        : address.label === "Office"
                                            ? Building2
                                            : MapPin;

                                return (
                                    <article
                                        key={address.id}
                                        className={`relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6 ${address.isDefault
                                                ? "border-blue-300 ring-1 ring-blue-100"
                                                : "border-slate-200"
                                            }`}
                                    >
                                        {address.isDefault && (
                                            <div className="absolute right-0 top-0 rounded-bl-xl bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white">
                                                Default Address
                                            </div>
                                        )}

                                        <div className="flex items-start gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                                                <Icon size={23} />
                                            </div>

                                            <div className="min-w-0 flex-1 pt-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h3 className="font-bold text-slate-950">
                                                        {address.label}
                                                    </h3>

                                                    {address.isDefault && (
                                                        <Star
                                                            size={15}
                                                            className="fill-amber-400 text-amber-400"
                                                        />
                                                    )}
                                                </div>

                                                <p className="mt-3 font-semibold text-slate-800">
                                                    {address.fullName}
                                                </p>

                                                <p className="mt-1 break-all text-sm text-slate-500">
                                                    {address.phone || "Phone number not added"}
                                                </p>

                                                <div className="mt-4 flex items-start gap-2">
                                                    <MapPinned
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-slate-400"
                                                    />
                                                    <p className="text-sm leading-6 text-slate-600">
                                                        {address.address || "Address details not added"}
                                                        {address.area && `, ${address.area}`}
                                                        {address.city && `, ${address.city}`}
                                                        {address.postalCode &&
                                                            ` - ${address.postalCode}`}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditForm(address)}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                                >
                                                    <Pencil size={14} />
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => deleteAddress(address.id)}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:border-rose-200 hover:bg-rose-50"
                                                >
                                                    <Trash2 size={14} />
                                                    Delete
                                                </button>
                                            </div>

                                            {!address.isDefault && (
                                                <button
                                                    type="button"
                                                    onClick={() => setDefault(address.id)}
                                                    className="text-xs font-semibold text-blue-700 transition hover:text-blue-900"
                                                >
                                                    Set as Default
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                                <MapPin size={30} />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-slate-950">
                                No saved addresses yet
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                Add your first delivery address to make your next checkout
                                easier.
                            </p>

                            <button
                                type="button"
                                onClick={openAddForm}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                <Plus size={17} />
                                Add Your First Address
                            </button>
                        </div>
                    )}
                </section>

                {/* Checkout Note */}
                <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                            <ShieldCheck size={21} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-950">
                                Ready for your next order?
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Continue shopping whenever you are ready.
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                    >
                        Browse Products
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                    Addresses are currently saved in this browser only. Secure account
                    syncing and server-side storage will be added during backend
                    integration.
                </p>
            </div>
        </main>
    );
}
