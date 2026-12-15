
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
    ArrowLeft,
    CheckCircle2,
    KeyRound,
    Mail,
    ShoppingBag,
} from "lucide-react";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!email.trim()) {
            setMessage("তোমার ইমেইল অ্যাড্রেস লিখো।");
            return;
        }

        setSubmitted(true);
        setMessage(
            "তোমার ইমেইল গ্রহণ করা হয়েছে। Password reset সুবিধাটি Backend যুক্ত করার পর চালু হবে।"
        );
    }

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#AEE2FF]px-4 py-12">
            <div className="w-full max-w-md">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
                    >
                        <ShoppingBag size={20} className="text-blue-700" />
                        <span className="text-lg font-bold tracking-tight text-slate-900">
                            MRGadgets<span className="text-blue-700">BD</span>
                        </span>
                    </Link>

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        {submitted ? (
                            <CheckCircle2 size={28} />
                        ) : (
                            <KeyRound size={28} />
                        )}
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Forgot Password?
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        তোমার অ্যাকাউন্টের সঙ্গে যুক্ত ইমেইল অ্যাড্রেসটি দাও। আমরা
                        পরবর্তীতে এই ইমেইলের মাধ্যমে Password Reset সুবিধা চালু করব।
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setMessage("");
                                        setSubmitted(false);
                                    }}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                                />
                            </div>
                        </div>

                        {message && (
                            <div
                                className={`rounded-xl border p-3 text-sm leading-6 ${submitted
                                        ? "border-blue-100 bg-blue-50 text-blue-800"
                                        : "border-amber-200 bg-amber-50 text-amber-800"
                                    }`}
                                role="status"
                            >
                                {message}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="flex w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-700/20"
                        >
                            Submit Request
                        </button>
                    </form>

                    <div className="mt-7 border-t border-slate-100 pt-6">
                        <Link
                            href="/login"
                            className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
                        >
                            <ArrowLeft size={16} />
                            Back to Sign In
                        </Link>
                    </div>
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    © {new Date().getFullYear()} MRGadgetsBD. All rights reserved.
                </p>
            </div>
        </main>
    );
}
