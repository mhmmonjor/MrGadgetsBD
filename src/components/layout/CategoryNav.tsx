
"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export const categories = [
  {
    name: "Apple Products",
    href: "/category/smartphones",
    items: [
      { name: "iPhone", href: "/category/smartphones" },
      { name: "iPad", href: "/category/computing" },
      { name: "MacBook", href: "/category/computing" },
      { name: "Mac mini", href: "/category/computing" },
      { name: "Apple Adapter", href: "/category/accessories" },
      { name: "AirPods", href: "/category/audio-gadgets" },
      { name: "EarPods", href: "/category/audio-gadgets" },
      { name: "Apple Watch", href: "/category/wearables" },
      { name: "AirTag", href: "/category/accessories" },
      { name: "iMac", href: "/category/computing" },
      { name: "Mac Studio", href: "/category/computing" },
      { name: "AirPods Max", href: "/category/audio-gadgets" },
    ],
  },
  {
    name: "Phones",
    href: "/category/smartphones",
    items: [
      { name: "Samsung", href: "/category/smartphones" },
      { name: "Xiaomi", href: "/category/smartphones" },
      { name: "OnePlus", href: "/category/smartphones" },
      { name: "Google Pixel", href: "/category/smartphones" },
      { name: "Other Brands", href: "/category/smartphones" },
    ],
  },
  {
    name: "Computers",
    href: "/category/computing",
    items: [
      { name: "MacBook", href: "/category/computing" },
      { name: "Windows Laptop", href: "/category/computing" },
      { name: "Desktop PC", href: "/category/computing" },
      { name: "Monitors", href: "/category/computing" },
    ],
  },
  {
    name: "Gadgets",
    href: "/category/audio-gadgets",
    items: [
      { name: "Earbuds & Headphones", href: "/category/audio-gadgets" },
      { name: "Power Banks", href: "/category/accessories" },
      { name: "Chargers & Cables", href: "/category/accessories" },
      { name: "Speakers", href: "/category/audio-gadgets" },
    ],
  },
  {
    name: "Smart Home",
    href: "/category/lifestyle",
    items: [
      { name: "Smart Lights", href: "/category/lifestyle" },
      { name: "Security Cameras", href: "/category/lifestyle" },
      { name: "Smart Plugs", href: "/category/lifestyle" },
      { name: "Home Automation", href: "/category/lifestyle" },
    ],
  },
  {
    name: "Lifestyle",
    href: "/category/lifestyle",
    items: [
      { name: "Personal Care", href: "/category/lifestyle" },
      { name: "Home Appliances", href: "/category/lifestyle" },
      { name: "Travel Accessories", href: "/category/lifestyle" },
    ],
  },
  {
    name: "Gaming",
    href: "/category/accessories",
    items: [
      { name: "Gaming Consoles", href: "/category/accessories" },
      { name: "Controllers", href: "/category/accessories" },
      { name: "Gaming Accessories", href: "/category/accessories" },
    ],
  },
  {
    name: "Accessories",
    href: "/category/accessories",
    items: [
      { name: "Phone Cases", href: "/category/accessories" },
      { name: "Screen Protectors", href: "/category/accessories" },
      { name: "Stands & Holders", href: "/category/accessories" },
    ],
  },
];

export default function CategoryNav() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  return (
    <nav className="relative z-40 hidden w-full border-b border-slate-200 bg-white shadow-sm md:block">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex min-h-12 items-center justify-between gap-1">
          {categories.map((category) => {
            const isOpen = openCategory === category.name;

            return (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => setOpenCategory(category.name)}
                onMouseLeave={() => setOpenCategory(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenCategory(isOpen ? null : category.name)
                  }
                  className={`flex min-h-12 items-center gap-1.5 border-b-2 px-2 text-xs font-semibold transition lg:px-3 lg:text-sm ${
                    isOpen
                      ? "border-blue-600 text-blue-700"
                      : "border-transparent text-slate-700 hover:border-blue-600 hover:text-blue-700"
                  }`}
                >
                  {category.name}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute left-0 top-full z-50 w-56 rounded-b-xl border border-slate-200 bg-white py-2 shadow-xl transition-all duration-150 ${
                    isOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-1 opacity-0"
                  }`}
                >
                  <Link
                    href={category.href}
                    onClick={() => setOpenCategory(null)}
                    className="block border-b border-slate-100 bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-wide text-blue-700 hover:bg-blue-50"
                  >
                    All {category.name}
                  </Link>

                  {category.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setOpenCategory(null)}
                      className="block px-4 py-2.5 text-sm text-slate-600 transition hover:bg-blue-50 hover:pl-5 hover:text-blue-700"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
