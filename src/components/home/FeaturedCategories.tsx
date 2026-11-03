
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Smartphones",
    subtitle: "Phones & mobile accessories",
    href: "/phones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    background: "bg-blue-50",
  },
  {
    name: "Audio & Gadgets",
    subtitle: "Earbuds, speakers & more",
    href: "/gadgets",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    background: "bg-slate-100",
  },
  {
    name: "Smart Home",
    subtitle: "A smarter way to live",
    href: "/smart-home",
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=85",
    background: "bg-cyan-50",
  },
  {
    name: "Computing & Gaming",
    subtitle: "PC, laptops & accessories",
    href: "/computers",
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85",
    background: "bg-indigo-50",
  },
  {
    name: "Lifestyle",
    subtitle: "Useful everyday innovations",
    href: "/lifestyle",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    background: "bg-amber-50",
  },
  {
    name: "Accessories",
    subtitle: "Essential everyday extras",
    href: "/accessories",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=85",
    background: "bg-sky-50",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="bg-white px-3 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-352.5">
        {/* Section heading */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-xs">
              Find your favourites
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
              Featured Categories
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
              Explore technology, smart living and everyday essentials
              selected for your lifestyle.
            </p>
          </div>

          <Link
            href="/products"
            className="mb-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-blue-700 transition hover:text-blue-500 sm:text-sm"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
            >
              {/* Image */}
              <div
                className={`relative aspect-[1.05/0.9] overflow-hidden ${category.background}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url("${category.image}")`,
                  }}
                  role="img"
                  aria-label={category.name}
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#0B1F3A]/20 to-transparent opacity-50" />

                <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight size={15} />
                </span>
              </div>

              {/* Category information */}
              <div className="p-3 sm:p-3.5">
                <h3 className="text-xs font-bold leading-5 text-[#0B1F3A] transition group-hover:text-blue-700 sm:text-sm">
                  {category.name}
                </h3>

                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">
                  {category.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
