
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

const categoryMap: Record<
  string,
  { name: string; image: string; description: string }
> = {
  "audio-gadgets": {
    name: "Audio & Gadgets",
    image: "/images/categories/EarPods.png",
    description: "Discover audio essentials and everyday gadgets.",
  },
  "audio-and-gadgets": {
    name: "Audio & Gadgets",
    image: "/images/categories/EarPods.png",
    description: "Discover audio essentials and everyday gadgets.",
  },
  wearables: {
    name: "Wearables",
    image: "/images/categories/fitness-tracker.png",
    description: "Explore smart wearables for your daily lifestyle.",
  },
  accessories: {
    name: "Accessories",
    image: "/images/categories/Mouse-pad.png",
    description: "Find useful accessories for your devices.",
  },
  smartphones: {
    name: "Smartphones",
    image: "/images/categories/Motorola-Phone.png",
    description: "Explore smartphones and mobile essentials.",
  },
  computing: {
    name: "Computing",
    image: "/images/categories/Macbook-Category.png",
    description: "Discover computing devices and productivity gear.",
  },
  lifestyle: {
    name: "Lifestyle",
    image: "/images/categories/HD-Camera.png",
    description: "Upgrade your everyday lifestyle with smart gadgets.",
  },
};

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const slug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug;

  const category = categoryMap[slug];

  useEffect(() => {
    if (category) {
      router.replace(
        `/products?category=${encodeURIComponent(category.name)}`
      );
    } else {
      router.replace("/products");
    }
  }, [category, router]);

  if (!category) {
    return (
      <main className="flex min-h-[40vh] items-center justify-center">
        <p className="text-slate-500">Loading category...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-blue-950 to-blue-800 text-white">
        <div className="grid min-h-65 items-center gap-6 p-6 sm:p-10 md:grid-cols-2">
          <div className="relative z-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
              MRGadgetsBD COLLECTION
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {category.name}
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-blue-100 sm:text-base">
              {category.description}
            </p>

            <button
              onClick={() =>
                router.push(
                  `/products?category=${encodeURIComponent(category.name)}`
                )
              }
              className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-100"
            >
              Explore Collection
            </button>
          </div>

          <div className="relative mx-auto h-48 w-full max-w-sm sm:h-56">
            <Image
              src={category.image}
              alt={category.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
