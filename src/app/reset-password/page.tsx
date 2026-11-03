
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
    ArrowLeft,
    CheckCircle2,
    Eye,
    EyeOff,
    KeyRound,
    LockKeyhole,
    ShieldCheck,
    ShoppingBag,
} from "lucide-react";

export default function ResetPasswordPage() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const requirements = [
        { label: "At least 8 characters", valid: password.length >= 8 },
        { label: "At least one uppercase letter", valid: /[A-Z]/.test(password) },
        { label: "At least one number", valid: /[0-9]/.test(password) },
        {
            label: "At least one special character",
            valid: /[^A-Za-z0-9]/.test(password),
        },
    ];

    const strength = requirements.filter((item) => item.valid).length;

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");
        setSuccess(false);

        if (strength < 4) {
            setMessage("পাসওয়ার্ডের সব শর্ত পূরণ করো।");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("দুটি পাসওয়ার্ড মিলছে না। আবার পরীক্ষা করো।");
            return;
        }

        setMessage(
            "Frontend Demo: পাসওয়ার্ড পরিবর্তন করতে Backend এবং যাচাইকৃত Reset Token প্রয়োজন।"
        );
    }

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-12">
            <div className="w-full max-w-md">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
                    <Link href="/" className="mb-8 inline-flex items-center gap-2">
                        <ShoppingBag size={22} className="text-blue-700" />
                        <span className="text-lg font-bold tracking-tight text-slate-900">
                            MRGadgets<span className="text-blue-700">BD</span>
                        </span>
                    </Link>

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        {success ? (
                            <CheckCircle2 size={28} />
                        ) : (
                            <ShieldCheck size={28} />
                        )}
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Reset Password
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        তোমার অ্যাকাউন্ট সুরক্ষিত রাখতে একটি শক্তিশালী নতুন পাসওয়ার্ড
                        তৈরি করো।
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                New Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Create a strong password"
                                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Confirm New Password
                            </label>

                            <div className="relative">
                                <KeyRound
                                    size={18}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    id="confirmPassword"
                                    type={showConfirm ? "text" : "password"}
                                    autoComplete="new-password"
                                    required
                                    value={confirmPassword}
                                    onChange={(event) =>
                                        setConfirmPassword(event.target.value)
                                    }
                                    placeholder="Enter password again"
                                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    aria-label={
                                        showConfirm ? "Hide confirm password" : "Show confirm password"
                                    }
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                                >
                                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                            <p className="mb-3 text-sm font-semibold text-slate-700">
                                Password Requirements
                            </p>

                            <div className="space-y-2">
                                {requirements.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex items-center gap-2 text-xs"
                                    >
                                        <CheckCircle2
                                            size={15}
                                            className={
                                                item.valid ? "text-green-600" : "text-slate-300"
                                            }
                                        />
                                        <span
                                            className={
                                                item.valid ? "text-green-700" : "text-slate-500"
                                            }
                                        >
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex gap-1.5">
                                {[1, 2, 3, 4].map((level) => (
                                    <div
                                        key={level}
                                        className={`h-1.5 flex-1 rounded-full ${strength >= level ? "bg-blue-600" : "bg-slate-200"
                                            }`}
                                    />
                                ))}
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                                Password strength:{" "}
                                {strength === 4
                                    ? "Strong"
                                    : strength >= 3
                                        ? "Good"
                                        : strength >= 1
                                            ? "Weak"
                                            : "Not entered"}
                            </p>
                        </div>

                        {message && (
                            <div
                                role="status"
                                className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm leading-6 text-blue-800"
                            >
                                {message}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-700/20"
                        >
                            Reset Password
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
                </section>

                <p className="mt-6 text-center text-xs text-slate-400">
                    © {new Date().getFullYear()} MRGadgetsBD. All rights reserved.
                </p>
            </div>
        </main>
    );
}
