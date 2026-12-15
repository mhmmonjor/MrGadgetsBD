
import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import CategoryNav from "@/components/layout/CategoryNav";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

export const metadata: Metadata = {
  title: "MRGadgetsBD | Innovating Your Lifestyle",
  description:
    "Discover premium gadgets, electronics, smart home products and lifestyle essentials at MRGadgetsBD.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#DFF6FF] text-slate-900 antialiased">
        <Header />

        <CategoryNav />

        <main className="pb-20 md:pb-0">
          {children}
        </main>

        <MobileBottomNav />
      </body>
    </html>
  );
}
