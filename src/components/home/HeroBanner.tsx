"use client";
import { useEffect, useState } from "react";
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
 
  },
  {
    title: "Fast Home Delivery",
    subtitle: "Delivery across Bangladesh",
    icon: Truck,
    color: "text-amber-500",
  
  },
  {
    title: "Exchange Facility",
    subtitle: "Explore exchange options",
    icon: PackageCheck,
    color: "text-emerald-500",
   
  },
  {
    title: "Best Price Deals",
    subtitle: "Discover available offers",
    icon: BadgePercent,
    color: "text-rose-500",

  },
  {
    title: "After-Sales Service",
    subtitle: "We're here to help",
    icon: Headset,
    color: "text-orange-500",

  },
];

export default function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slide = slides[activeSlide];

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide(
      (current) => (current + 1) % slides.length
    );
  };

  return (
    <section className="bg-white px-3 pb-3 pt-3 sm:px-5 sm:pb-5 lg:px-8 lg:pb-7">
      <div className="mx-auto max-w-352.5">

        {/* MAIN BANNER + PROMOTIONS */}
        <div className="grid grid-cols-1 gap-2 sm:gap-4 lg:grid-cols-[2.45fr_1fr]">

          {/* MAIN HERO SLIDER */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget
                )
              ) {
                setIsPaused(false);
              }
            }}
            aria-roledescription="carousel"
            aria-label="Featured collections"
            className={`relative isolate flex aspect-[1.85/1] w-full min-w-0 overflow-hidden rounded-md bg-linear-to-br sm:aspect-[2.3/1] sm:rounded-lg lg:aspect-[1.98/1] ${slide.background}`}
          >

            {/* TEXT CONTENT */}
            <div className="relative z-10 flex w-[58%] min-w-0 flex-col justify-center px-3 py-2 pb-4 sm:w-[60%] sm:px-9 sm:py-8 lg:w-[55%] lg:px-12">

              <p className="mb-1 text-[6px] font-bold uppercase tracking-[0.06em] text-slate-600 min-[400px]:text-[8px] sm:mb-3 sm:text-xs sm:tracking-[0.2em]">
                {slide.eyebrow}
              </p>

              <h1
                className={`text-[17px] font-black leading-[1.05] tracking-tight min-[400px]:text-[23px] sm:text-5xl lg:text-6xl ${slide.accent}`}
              >
                {slide.title}
              </h1>

              <p className="mt-1 max-w-xs text-[7px] font-medium leading-[1.3] text-slate-600 min-[400px]:text-[9px] sm:mt-4 sm:text-sm sm:leading-6 lg:text-base">
                {slide.subtitle}
              </p>

              {/* PRICE */}
              <div className="mt-2 sm:mt-7">
                <p className="text-[7px] font-semibold text-slate-600 sm:text-xs">
                  Starting from
                </p>

                <p className="mt-0.5 flex flex-wrap items-baseline gap-1 sm:mt-1">
                  <span className="text-[19px] font-black tracking-tight text-orange-500 min-[400px]:text-2xl sm:text-5xl lg:text-6xl">
                    ৳{slide.price}
                  </span>

                  <span className="text-[7px] font-bold text-slate-700 sm:text-sm">
                    onwards
                  </span>
                </p>
              </div>

              {/* SHOP BUTTON */}
              <Link
                href={slide.href}
                className="mt-2 inline-flex w-fit items-center gap-1 rounded bg-[#0b1d38] px-2 py-1.5 text-[7px] font-bold text-white transition hover:bg-blue-700 min-[400px]:text-[9px] sm:mt-6 sm:gap-2 sm:rounded-md sm:px-5 sm:py-3 sm:text-sm"
              >
                {slide.button}
                <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </div>

            {/* PRODUCT IMAGE */}
            <div className="absolute inset-y-0 right-0 z-0 w-[54%] sm:w-[52%]">
              <div
                key={slide.image}
                role="img"
                aria-label={slide.title}
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{
                  backgroundImage: `url("${slide.image}")`,
                }}
              />

              <div className="absolute inset-0 bg-linear-to-r from-blue-50/90 via-blue-50/20 to-transparent" />
            </div>

            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous banner"
              className="absolute left-1 top-1/2 z-20 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white sm:left-3 sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-3 w-3 sm:h-5 sm:w-5" />
            </button>

            {/* NEXT BUTTON */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner"
              className="absolute right-1 top-1/2 z-20 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white sm:right-3 sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-3 w-3 sm:h-5 sm:w-5" />
            </button>

            {/* SLIDER INDICATORS */}
            <div className="absolute bottom-1.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 sm:bottom-4 sm:gap-1.5">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show banner ${index + 1}`}
                  aria-current={
                    activeSlide === index
                      ? "true"
                      : undefined
                  }
                  onClick={() => setActiveSlide(index)}
                  className={`h-1 rounded-full transition-all duration-300 sm:h-1.5 ${activeSlide === index
                    ? "w-5 bg-orange-500 sm:w-7"
                    : "w-1 bg-white ring-1 ring-slate-300 sm:w-1.5"
                    }`}
                />
              ))}
            </div>
          </div>

          {/* TWO PROMOTIONS SIDE BY SIDE ON MOBILE */}
          <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-1">

            {/* PROMOTION ONE */}
            <Link
              href="/offers"
              className="group relative isolate flex aspect-[1.85/1] min-w-0 overflow-hidden rounded-md bg-[#fff4df] sm:aspect-[1.85/1] sm:rounded-lg lg:aspect-[1.78/1]"
            >
              <div
                className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=85')",
                }}
              />

              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#fff8e9]/95 via-[#fff8e9]/80 to-[#fff8e9]/10" />

              <div className="flex w-[85%] min-w-0 flex-col justify-center p-2 sm:w-[72%] sm:p-6">
                <span className="text-[6px] font-extrabold uppercase tracking-wide text-orange-600 sm:text-[10px]">
                  Special Offers
                </span>

                <h2 className="mt-0.5 text-[13px] font-black leading-tight text-slate-900 min-[400px]:text-base sm:mt-2 sm:text-3xl">
                  Exclusive
                  <span className="block text-orange-600">
                    Deals
                  </span>
                </h2>

                <span className="mt-1 inline-flex items-center gap-0.5 text-[7px] font-bold text-slate-800 sm:mt-3 sm:gap-1 sm:text-xs">
                  Shop Offers
                  <ChevronRight className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>

            {/* PROMOTION TWO */}
            <Link
              href="/gadgets"
              className="group relative isolate flex aspect-[1.85/1] min-w-0 overflow-hidden rounded-md bg-[#f1f4ff] sm:aspect-[1.85/1] sm:rounded-lg lg:aspect-[1.78/1]"
            >
              <div
                className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85')",
                }}
              />

              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#f3f5ff]/95 via-[#f3f5ff]/75 to-transparent" />

              <div className="flex w-[85%] min-w-0 flex-col justify-center p-2 sm:w-[72%] sm:p-6">
                <span className="text-[6px] font-extrabold uppercase tracking-wide text-blue-700 sm:text-[10px]">
                  Find Your Next Gadget
                </span>

                <h2 className="mt-0.5 text-[13px] font-black leading-tight text-slate-900 min-[400px]:text-base sm:mt-2 sm:text-3xl">
                  Tech for
                  <span className="block text-blue-700">
                    Every Day
                  </span>
                </h2>

                <span className="mt-1 inline-flex items-center gap-0.5 text-[7px] font-bold text-slate-800 sm:mt-3 sm:gap-1 sm:text-xs">
                  Explore Gadgets
                  <ChevronRight className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* SERVICE BAR - DESKTOP/TABLET ONLY */}
        <div className="mt-4 hidden grid-cols-3 overflow-hidden rounded-xl border border-slate-200 bg-[#fafafa] sm:grid lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="flex min-h-19 items-center gap-2.5 border-r border-b border-slate-200 px-3 py-4 transition hover:bg-blue-50 lg:border-b-0"
              >
                <Icon
                  size={25}
                  strokeWidth={1.6}
                  className={`shrink-0 ${service.color}`}
                />

                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold leading-4 text-slate-800 lg:text-[13px]">
                    {service.title}
                  </span>

                  <span className="mt-1 hidden text-[10px] leading-4 text-slate-500 xl:block">
                    {service.subtitle}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}