"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Mail,
    Phone,
    MapPin,
    CheckCircle2,
    Smartphone,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "All Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
];

const supportLinks = [
    { label: "Frequently Asked Questions", href: "/faq" },
    { label: "Delivery Information", href: "/delivery" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "Warranty Information", href: "/warranty" },
];

export default function NewsletterFooter() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your email address.");
            return;
        }

        // Demo only: no email is saved or sent yet.
        setMessage("Thanks for your interest! Newsletter signup will be available soon.");
        setEmail("");
    }

    return (
        <footer className="bg-[#08172B] text-white">
            {/* Newsletter */}
            <div className="border-b border-white/10">
                <div className="mx-auto max-w-352.5 px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
                    <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                        <div className="max-w-xl">
                            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                                <Mail size={16} />
                                Stay Connected
                            </div>

                            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                                Get the Latest Gadgets & Exclusive Updates
                            </h2>

                            <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
                                Discover new arrivals, product updates and special offers
                                from MRGadgetsBD.
                            </p>
                        </div>

                        <div className="w-full max-w-lg">
                            <form
                                onSubmit={handleSubscribe}
                                className="flex flex-col gap-3 sm:flex-row"
                            >
                                <label htmlFor="newsletter-email" className="sr-only">
                                    Email address
                                </label>

                                <input
                                    id="newsletter-email"
                                    type="email"
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        setMessage("");
                                    }}
                                    placeholder="Enter your email address"
                                    required
                                    className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                                />

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                                >
                                    Subscribe
                                    <ArrowRight size={16} />
                                </button>
                            </form>

                            {message && (
                                <p
                                    aria-live="polite"
                                    className="mt-3 flex items-start gap-2 text-xs leading-5 text-cyan-300"
                                >
                                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                                    {message}
                                </p>
                            )}

                            <p className="mt-3 text-[10px] leading-5 text-slate-400">
                                Newsletter signup is a demo and does not save or send your
                                email yet.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main footer */}
            <div className="mx-auto max-w-352.5 px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block">
                            <span className="text-2xl font-black tracking-tight">
                                <span className="text-white">MR</span>
                                <span className="text-cyan-400">Gadgets</span>
                                <span className="text-white">BD</span>
                            </span>
                        </Link>

                        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                            INNOVATING YOUR LIFESTYLE
                        </p>

                        <p className="mt-4 max-w-xs text-xs leading-6 text-slate-300 sm:text-sm">
                            Your destination for discovering modern gadgets and
                            technology accessories for everyday life.
                        </p>

                        <div className="mt-5 flex items-center gap-3">
                            
                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                            >
                                f
                            </a>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                            >
                                ig
                            </a>

                            <a
                                href="https://www.youtube.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                            >
                                ▶
                            </a>
                            
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="text-sm font-extrabold text-white sm:text-base">
                            Quick Links
                        </h3>

                        <ul className="mt-5 space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-xs text-slate-300 transition hover:text-cyan-300 sm:text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer support */}
                    <div>
                        <h3 className="text-sm font-extrabold text-white sm:text-base">
                            Customer Support
                        </h3>

                        <ul className="mt-5 space-y-3">
                            {supportLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-xs text-slate-300 transition hover:text-cyan-300 sm:text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-extrabold text-white sm:text-base">
                            Get in Touch
                        </h3>

                        <p className="mt-4 text-xs leading-6 text-slate-300 sm:text-sm">
                            Have a question about a product or order? Get in touch with us.
                        </p>

                        <div className="mt-5 space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan-300">
                                    <Phone size={17} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-white">Phone</p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Contact details coming soon
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan-300">
                                    <Mail size={17} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-white">Email</p>
                                    <p className="mt-1 break-all text-xs text-slate-400">
                                        Official email coming soon
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan-300">
                                    <MapPin size={17} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-white">Location</p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Bangladesh
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment information */}
                <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-bold text-white">
                            Payment Options
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold text-slate-300">
                                Cash on Delivery
                            </span>
                            <span className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold text-slate-300">
                                Online Payment
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Smartphone size={17} className="text-cyan-300" />
                        Designed for desktop & mobile
                    </div>
                </div>

                {/* Bottom footer */}
                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {new Date().getFullYear()} MRGadgetsBD. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <Link
                            href="/privacy"
                            className="transition hover:text-cyan-300"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="/terms"
                            className="transition hover:text-cyan-300"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}