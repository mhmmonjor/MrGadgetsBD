
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import {
    Heart,
    ShoppingBag,
    Trash2,
    ArrowRight,
    Star,
    PackageOpen,
} from "lucide-react";

export default function WishlistPage() {
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("mrgadgets-wishlist");

            if (saved) {
                const parsed: unknown = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    setWishlist(
                        parsed.filter(
                            (id): id is number => typeof id === "number"
                        )
                    );
                }
            }
        } catch {
            setWishlist([]);
        }

        setReady(true);
    }, []);

    const saveWishlist = (updated: number[]) => {
        setWishlist(updated);
        localStorage.setItem(
            "mrgadgets-wishlist",
            JSON.stringify(updated)
        );
    };

    const wishlistProducts = products.filter((product) =>
        wishlist.includes(product.id)
    );

    const removeProduct = (id: number) => {
        saveWishlist(wishlist.filter((item) => item !== id));
    };

    const addToCart = (id: number) => {
        const product = products.find((item) => item.id === id);
        if (!product) return;

        try {
            const saved = localStorage.getItem("mrgadgets-cart");
            const cart: Array<{
                id: number;
                name: string;
                price: number;
                quantity: number;
                image: string;
            }> = saved ? JSON.parse(saved) : [];

            const existing = cart.find((item) => item.id === id);

            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image,
                });
            }

            localStorage.setItem("mrgadgets-cart", JSON.stringify(cart));
            alert("Product added to your cart!");
        } catch {
            alert("Could not add the product to your cart.");
        }
    };

    if (!ready) {
        return (
            <main className="min-h-[60vh] bg-slate-50 px-4 py-16">
                <div className="mx-auto max-w-6xl animate-pulse">
                    <div className="h-9 w-56 rounded-lg bg-slate-200" />
                    <div className="mt-8 h-56 rounded-3xl bg-white" />
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                {/* Heading */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                            <Heart size={14} />
                            YOUR PERSONAL COLLECTION
                        </div>

                        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                            My Wishlist
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Keep your favourite gadgets in one place.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 self-start rounded-2xl border border-slate-200 bg-white px-5 py-3 sm:self-auto">
                        <Heart size={21} className="text-blue-700" />
                        <div>
                            <p className="text-xl font-bold text-slate-950">
                                {wishlistProducts.length}
                            </p>
                            <p className="text-xs text-slate-500">Saved items</p>
                        </div>
                    </div>
                </div>

                {/* Empty State */}
                {wishlistProducts.length === 0 ? (
                    <section className="mt-8 rounded-3xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm sm:px-10">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                            <PackageOpen size={35} className="text-blue-700" />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold text-slate-950">
                            Your wishlist is empty
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                            Found something you love? Save your favourite gadgets
                            here so you can find them again whenever you want.
                        </p>

                        <Link
                            href="/products"
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            <ShoppingBag size={17} />
                            Explore Products
                            <ArrowRight size={16} />
                        </Link>
                    </section>
                ) : (
                    <>
                        {/* Wishlist Products */}
                        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {wishlistProducts.map((product) => {
                                const discount =
                                    product.oldPrice > product.price
                                        ? Math.round(
                                            ((product.oldPrice - product.price) /
                                                product.oldPrice) *
                                            100
                                        )
                                        : 0;

                                return (
                                    <article
                                        key={product.id}
                                        className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-50 p-5">
                                            {discount > 0 && (
                                                <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white">
                                                    -{discount}%
                                                </span>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => removeProduct(product.id)}
                                                aria-label={`Remove ${product.name} from wishlist`}
                                                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-red-500 shadow-sm transition hover:bg-red-50"
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                            <Link
                                                href={`/products/${product.id}`}
                                                className="flex h-full w-full items-center justify-center"
                                            >
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                                                />
                                            </Link>
                                        </div>

                                        <div className="p-5">
                                            <p className="text-xs font-medium uppercase tracking-wider text-blue-700">
                                                {product.category}
                                            </p>

                                            <Link href={`/products/${product.id}`}>
                                                <h2 className="mt-2 line-clamp-2 min-h-12 font-semibold leading-6 text-slate-900 transition hover:text-blue-700">
                                                    {product.name}
                                                </h2>
                                            </Link>

                                            <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-500">
                                                <Star size={14} fill="currentColor" />
                                                <span className="font-semibold">
                                                    {product.rating ?? 4.5}
                                                </span>
                                                <span className="text-slate-400">
                                                    ({product.reviews ?? 0} reviews)
                                                </span>
                                            </div>

                                            <div className="mt-4 flex flex-wrap items-center gap-2">
                                                <span className="text-lg font-bold text-slate-950">
                                                    ৳{product.price.toLocaleString("en-BD")}
                                                </span>

                                                {product.oldPrice > product.price && (
                                                    <span className="text-sm text-slate-400 line-through">
                                                        ৳{product.oldPrice.toLocaleString("en-BD")}
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => addToCart(product.id)}
                                                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                            >
                                                <ShoppingBag size={17} />
                                                Add to Cart
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => removeProduct(product.id)}
                                                className="mt-3 w-full py-2 text-xs font-medium text-slate-500 transition hover:text-red-600"
                                            >
                                                Remove from Wishlist
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                            <p className="text-sm text-slate-600">
                                Saved {wishlistProducts.length}{" "}
                                {wishlistProducts.length === 1 ? "item" : "items"} for later.
                            </p>

                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                            >
                                Continue Shopping
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}
