
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import CategoryNav from "@/components/layout/CategoryNav";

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
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Header />
        <CategoryNav />
        <main>{children}</main>
      </body>
    </html>
  );
}
