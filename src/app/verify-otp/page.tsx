
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import {
    ArrowLeft,
    CheckCircle2,
    Mail,
    RefreshCw,
    ShieldCheck,
    ShoppingBag,
} from "lucide-react";

export default function VerifyOtpPage() {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [seconds, setSeconds] = useState(60);
    const [message, setMessage] = useState("");
    const [verified, setVerified] = useState(false);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (seconds <= 0) return;

        const timer = window.setTimeout(() => {
            setSeconds((current) => current - 1);
        }, 1000);

        return () => window.clearTimeout(timer);
    }, [seconds]);

    function handleChange(index: number, value: string) {
        const digit = value.replace(/\D/g, "").slice(-1);
        const updated = [...otp];
        updated[index] = digit;
        setOtp(updated);
        setMessage("");

        if (digit && index < 5) {
            inputs.current[index + 1]?.focus();
        }
    }

    function handleKeyDown(
        index: number,
        event: KeyboardEvent<HTMLInputElement>
    ) {
        if (event.key === "Backspace" && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowLeft" && index > 0) {
            inputs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowRight" && index < 5) {
            inputs.current[index + 1]?.focus();
        }
    }

    function handlePaste(event: ClipboardEvent<HTMLDivElement>) {
        event.preventDefault();

        const digits = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6)
            .split("");

        if (digits.length === 0) return;

        setOtp(Array.from({ length: 6 }, (_, i) => digits[i] || ""));
        setMessage("");
        inputs.current[Math.min(digits.length, 5)]?.focus();
    }

    function handleResend() {
        if (seconds > 0) return;

        setOtp(["", "", "", "", "", ""]);
        setSeconds(60);
        setMessage(
            "Resend OTP-এর UI প্রস্তুত। আসল OTP পাঠানোর সুবিধা Backend যুক্ত হলে চালু হবে।"
        );
        inputs.current[0]?.focus();
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (otp.some((digit) => digit === "")) {
            setMessage("অনুগ্রহ করে ৬ সংখ্যার OTP পূরণ করো।");
            return;
        }

        setMessage(
            "OTP Verification এখন Demo Mode-এ আছে। আসল কোড যাচাই Backend যুক্ত হলে কাজ করবে।"
        );
    }

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#DFF6FF] px-4 py-12">
            <div className="w-full max-w-md">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2"
                    >
                        <ShoppingBag size={22} className="text-blue-700" />
                        <span className="text-lg font-bold tracking-tight text-slate-900">
                            MRGadgets<span className="text-blue-700">BD</span>
                        </span>
                    </Link>

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        {verified ? (
                            <CheckCircle2 size={28} />
                        ) : (
                            <ShieldCheck size={28} />
                        )}
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Verify Your Email
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        তোমার ইমেইলে পাঠানো ৬ সংখ্যার verification code নিচে লিখে
                        তোমার পরিচয় যাচাই করো।
                    </p>

                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm">
                            <Mail size={19} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Email Verification
                            </p>
                            <p className="text-xs text-slate-500">
                                Enter your 6-digit verification code
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-7">
                        <label className="mb-3 block text-sm font-semibold text-slate-700">
                            Verification Code
                        </label>

                        <div
                            className="grid grid-cols-6 gap-2 sm:gap-3"
                            onPaste={handlePaste}
                        >
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(element) => {
                                        inputs.current[index] = element;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete={index === 0 ? "one-time-code" : "off"}
                                    aria-label={`OTP digit ${index + 1}`}
                                    maxLength={1}
                                    value={digit}
                                    onChange={(event) =>
                                        handleChange(index, event.target.value)
                                    }
                                    onKeyDown={(event) => handleKeyDown(index, event)}
                                    className="h-12 min-w-0 rounded-xl border border-slate-200 bg-white text-center text-lg font-bold text-slate-900 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 sm:h-14"
                                />
                            ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm">
                            <span className="text-slate-500">Didn't receive the code?</span>

                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={seconds > 0}
                                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 transition hover:text-blue-900 disabled:cursor-not-allowed disabled:text-slate-400"
                            >
                                <RefreshCw size={14} />
                                Resend OTP
                            </button>
                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                            {seconds > 0
                                ? `Resend available in 00:${String(seconds).padStart(2, "0")}`
                                : "You can request a new code now."}
                        </p>

                        {message && (
                            <div
                                role="status"
                                className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm leading-6 text-blue-800"
                            >
                                {message}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="mt-6 w-full rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-700/20"
                        >
                            Verify Code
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
