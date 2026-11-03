
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Calculator,
  Truck,
  PackageCheck,
  BadgePercent,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const slides = [
  {
    eyebrow: "BUILD YOUR DREAM SETUP",
    title: "Your Dream PC",
    subtitle: "Powerful performance. Smarter prices.",
    price: "28,999",
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=90",
    button: "Explore Computers",
    href: "/computers",
    background: "from-sky-50 via-blue-50 to-indigo-100",
    accent: "text-orange-500",
  },
  {
    eyebrow: "UPGRADE YOUR EVERYDAY",
    title: "Next-Level Gadgets",
    subtitle: "Discover technology made for you.",
    price: "1,499",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=90",
    button: "Shop Gadgets",
    href: "/gadgets",
    background: "from-blue-50 via-slate-50 to-cyan-100",
    accent: "text-blue-600",
  },
  {
    eyebrow: "SMARTER LIVING STARTS HERE",
    title: "Smart Home",
    subtitle: "Make every corner work smarter.",
    price: "999",
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=90",
    button: "Explore Smart Home",
    href: "/smart-home",
    background: "from-indigo-50 via-blue-50 to-slate-100",
    accent: "text-indigo-600",
  },
];

const services = [
  {
    title: "Flexible Payment",
    subtitle: "Convenient payment options",
    icon: Calculator,
    color: "text-violet-500",
    href: "/payment",
  },
  {
    title: "Fast Home Delivery",
    subtitle: "Delivery across Bangladesh",
    icon: Truck,
    color: "text-amber-500",
    href: "/delivery",
  },
  {
    title: "Exchange Facility",
    subtitle: "Explore exchange options",
    icon: PackageCheck,
    color: "text-emerald-500",
    href: "/exchange",
  },
  {
    title: "Best Price Deals",
    subtitle: "Discover available offers",
    icon: BadgePercent,
    color: "text-rose-500",
    href: "/offers",
  },
  {
    title: "After-Sales Service",
    subtitle: "We're here to help",
    icon: Headset,
    color: "text-orange-500",
    href: "/support",
  },
];

export default function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  const previousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section className="bg-white px-3 pb-5 pt-4 sm:px-5 lg:px-8 lg:pb-7">
      <div className="mx-auto max-w-352.5">
        {/* Main banner + side promotions */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2.45fr_1fr]">
          {/* Main carousel */}
          <div
            className={`relative isolate flex min-h-75 overflow-hidden rounded-lg bg-linear-to-br ${slide.background} sm:min-h-92.5 lg:aspect-[1.98/1] lg:min-h-0`}
          >
            {/* Text */}
            <div className="relative z-10 flex w-[60%] flex-col justify-center px-5 py-8 sm:px-9 lg:w-[55%] lg:px-12">
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600 sm:text-xs sm:tracking-[0.2em]">
                {slide.eyebrow}
              </p>

              <h1
                className={`text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${slide.accent}`}
              >
                {slide.title}
              </h1>

              <p className="mt-3 max-w-xs text-xs font-medium leading-5 text-slate-600 sm:mt-4 sm:text-sm sm:leading-6 lg:text-base">
                {slide.subtitle}
              </p>

              <div className="mt-5 sm:mt-7">
                <p className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                  Starting from
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-1">
                  <span className="text-3xl font-black tracking-tight text-orange-500 sm:text-5xl lg:text-6xl">
                    ৳{slide.price}
                  </span>
                  <span className="text-xs font-bold text-slate-700 sm:text-sm">
                    onwards
                  </span>
                </p>
              </div>

              <Link
                href={slide.href}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-[#0b1d38] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700 sm:mt-6 sm:px-5 sm:py-3 sm:text-sm"
              >
                {slide.button}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Product image */}
            <div className="absolute inset-y-0 right-0 w-[51%] sm:w-[52%]">
              <div
                key={slide.image}
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{ backgroundImage: `url("${slide.image}")` }}
                role="img"
                aria-label={slide.title}
              />
              <div className="absolute inset-0 bg-linear-to-r from-blue-50/90 via-blue-50/20 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
            </div>

            {/* Previous */}
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous banner"
              className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white sm:left-3 sm:h-9 sm:w-9"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner"
              className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white sm:right-3 sm:h-9 sm:w-9"
            >
              <ChevronRight size={20} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-4">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show banner ${index + 1}`}
                  aria-current={activeSlide === index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-7 bg-orange-500"
                      : "w-1.5 bg-white ring-1 ring-slate-300 hover:bg-orange-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right promotional banners */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {/* Promotion one */}
            <Link
              href="/offers"
              className="group relative isolate flex min-h-40 overflow-hidden rounded-lg bg-[#fff4df] sm:min-h-47.5 lg:aspect-[1.78/1] lg:min-h-0"
            >
              <div
                className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=85')",
                }}
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#fff8e9]/95 via-[#fff8e9]/80 to-[#fff8e9]/10" />

              <div className="flex w-[72%] flex-col justify-center p-5 sm:p-6">
                <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-orange-600 sm:text-[10px]">
                  Special Offers
                </span>
                <h2 className="mt-2 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
                  Exclusive
                  <span className="block text-orange-600">Deals</span>
                </h2>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                  Shop Offers <ArrowRightIcon />
                </span>
              </div>
            </Link>

            {/* Promotion two */}
            <Link
              href="/gadgets"
              className="group relative isolate flex min-h-40 overflow-hidden rounded-lg bg-[#f1f4ff] sm:min-h-47.5 lg:aspect-[1.78/1] lg:min-h-0"
            >
              <div
                className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85')",
                }}
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#f3f5ff]/95 via-[#f3f5ff]/75 to-transparent" />

              <div className="flex w-[72%] flex-col justify-center p-5 sm:p-6">
                <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-blue-700 sm:text-[10px]">
                  Find Your Next Gadget
                </span>
                <h2 className="mt-2 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
                  Tech for
                  <span className="block text-blue-700">Every Day</span>
                </h2>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                  Explore Gadgets <ArrowRightIcon />
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Service highlights */}
        <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-[#fafafa] sm:grid-cols-3 lg:grid-cols-5">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className={`flex min-h-19 items-center gap-2.5 px-3 py-4 transition hover:bg-blue-50 sm:gap-3 sm:px-4 ${
                  index !== services.length - 1
                    ? "border-b border-slate-200 sm:border-b-0 lg:border-r"
                    : ""
                } ${
                  index === 0 || index === 2 || index === 4
                    ? "sm:border-r"
                    : ""
                }`}
              >
                <Icon
                  size={25}
                  strokeWidth={1.6}
                  className={`shrink-0 ${service.color}`}
                />
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold leading-4 text-slate-800 sm:text-xs lg:text-[13px]">
                    {service.title}
                  </span>
                  <span className="mt-1 hidden text-[10px] leading-4 text-slate-500 xl:block">
                    {service.subtitle}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ArrowRightIcon() {
  return <ChevronRight size={14} />;
}
