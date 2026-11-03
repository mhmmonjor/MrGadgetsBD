"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Heart,
  ShoppingCart,
  Star,
  X,
  ChevronDown,
  ChevronUp,
  Check,
  Package,
  RotateCcw,
  LayoutGrid,
  List,
  Filter,
} from "lucide-react";
import { products } from "@/data/products";

const brands = ["Apple", "Samsung", "Sony", "Xiaomi", "Other"];

const ratingOptions = [
  { label: "4★ & above", value: 4 },
  { label: "3★ & above", value: 3 },
  { label: "2★ & above", value: 2 },
];

const categoryBanners: Record<
  string,
  { title: string; description: string; image: string }
> = {
  "Audio & Gadgets": {
    title: "Audio & Gadgets",
    description: "Discover audio essentials and gadgets designed for everyday life.",
    image: "/images/categories/EarPods.png",
  },
  Wearables: {
    title: "Wearables Collection",
    description: "Explore smart wearables to stay connected every day.",
    image: "/images/categories/fitness-tracker.png",
  },
  Accessories: {
    title: "Accessories Collection",
    description: "The right accessories to complete your setup.",
    image: "/images/categories/Mouse-pad.png",
  },
  Smartphones: {
    title: "Smartphones Collection",
    description: "Discover mobile technology for your everyday needs.",
    image: "/images/categories/Motorola-Phone.png",
  },
  Computing: {
    title: "Computing Collection",
    description: "Power your productivity with modern computing devices.",
    image: "/images/categories/Macbook-Category.png",
  },
  Lifestyle: {
    title: "Lifestyle Collection",
    description: "Upgrade your lifestyle with practical, innovative gadgets.",
    image: "/images/categories/HD-Camera.png",
  },
};

type SortOption =
  | "featured"
  | "price-low"
  | "price-high"
  | "name"
  | "rating";

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";
  const searchParam = searchParams.get("search") || "";

  const [search, setSearch] = useState(searchParam);
  const [category, setCategory] = useState(categoryParam);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [stockOnly, setStockOnly] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [expanded, setExpanded] = useState({
    category: true,
    price: true,
    brand: true,
    rating: true,
    stock: true,
  });

  useEffect(() => {
    setCategory(categoryParam);
    setSearch(searchParam);
  }, [categoryParam, searchParam]);

  // Load saved cart and wishlist IDs on the client.
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("mrgadgets-wishlist");
      const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
      setWishlist(Array.isArray(parsedWishlist) ? parsedWishlist : []);

      const savedCart = localStorage.getItem("mrgadgets-cart");
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];
      setCart(
        Array.isArray(parsedCart)
          ? parsedCart.map((item: { id: number }) => item.id)
          : []
      );
    } catch {
      setWishlist([]);
      setCart([]);
    }
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    []
  );

  const banner = categoryBanners[category];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const term = search.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    result = result.filter(
      (p) => p.price >= minPrice && p.price <= maxPrice
    );

    if (selectedBrands.length > 0) {
      result = result.filter((p) => {
        const name = p.name.toLowerCase();

        return selectedBrands.some((brand) => {
          if (brand === "Apple")
            return (
              name.includes("iphone") ||
              name.includes("apple") ||
              name.includes("ipad") ||
              name.includes("mac")
            );
          if (brand === "Samsung")
            return name.includes("samsung") || name.includes("galaxy");
          if (brand === "Sony") return name.includes("sony");
          if (brand === "Xiaomi")
            return name.includes("xiaomi") || name.includes("redmi");

          return !(
            name.includes("iphone") ||
            name.includes("apple") ||
            name.includes("ipad") ||
            name.includes("mac") ||
            name.includes("samsung") ||
            name.includes("galaxy") ||
            name.includes("sony") ||
            name.includes("xiaomi") ||
            name.includes("redmi")
          );
        });
      });
    }

    if (selectedRating > 0) {
      result = result.filter((p) => (p.rating ?? 0) >= selectedRating);
    }

    if (stockOnly) {
      result = result.filter(
        (p) => (p as typeof p & { inStock?: boolean }).inStock !== false
      );
    }

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      default:
        result.sort(
          (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller)
        );
    }

    return result;
  }, [
    search,
    category,
    selectedBrands,
    selectedRating,
    stockOnly,
    minPrice,
    maxPrice,
    sort,
  ]);

  const activeFilterCount =
    (category !== "All" ? 1 : 0) +
    (selectedBrands.length > 0 ? 1 : 0) +
    (selectedRating > 0 ? 1 : 0) +
    (stockOnly ? 1 : 0) +
    (minPrice > 0 || maxPrice < 100000 ? 1 : 0);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setSelectedBrands([]);
    setSelectedRating(0);
    setStockOnly(false);
    setMinPrice(0);
    setMaxPrice(100000);
    setSort("featured");
  }

  function toggleBrand(brand: string) {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((b) => b !== brand)
        : [...current, brand]
    );
  }

  function toggleWishlist(id: number) {
    setWishlist((current) => {
      const updated = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

      try {
        localStorage.setItem("mrgadgets-wishlist", JSON.stringify(updated));
        window.dispatchEvent(new Event("wishlistUpdated"));
      } catch {
        alert("Wishlist update failed. Please try again.");
      }

      return updated;
    });
  }

  function toggleCart(id: number) {
    const product = products.find((item) => item.id === id);

    if (!product) return;

    try {
      const savedCart = localStorage.getItem("mrgadgets-cart");
      const currentCart = savedCart ? JSON.parse(savedCart) : [];

      const existingProduct = currentCart.find(
        (item: { id: number }) => item.id === id
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = currentCart.map(
          (item: { id: number; quantity: number }) =>
            item.id === id
              ? { ...item, quantity: item.quantity + 1 }
              : item
        );
      } else {
        updatedCart = [
          ...currentCart,
          {
            ...product,
            quantity: 1,
          },
        ];
      }

      localStorage.setItem("mrgadgets-cart", JSON.stringify(updatedCart));
      setCart(updatedCart.map((item: { id: number }) => item.id));
      window.dispatchEvent(new Event("cartUpdated"));
    } catch {
      alert("Cart update failed. Please try again.");
    }
  }

  function toggleSection(section: keyof typeof expanded) {
    setExpanded((current) => ({
      ...current,
      [section]: !current[section],
    }));
  }

  function FilterSection({
    title,
    section,
    children,
  }: {
    title: string;
    section: keyof typeof expanded;
    children: React.ReactNode;
  }) {
    return (
      <section className="border-b border-slate-100 py-4 last:border-b-0">
        <button
          type="button"
          onClick={() => toggleSection(section)}
          className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-800"
        >
          {title}
          {expanded[section] ? (
            <ChevronUp size={16} className="text-slate-400" />
          ) : (
            <ChevronDown size={16} className="text-slate-400" />
          )}
        </button>

        {expanded[section] && <div className="mt-4">{children}</div>}
      </section>
    );
  }

  function FilterSidebar() {
    return (
      <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-blue-600" />
            <h2 className="text-base font-extrabold text-slate-900">
              Filters
            </h2>
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            Clear all
          </button>
        </div>

        <FilterSection title="Categories" section="category">
          <div className="space-y-2.5">
            {categories.map((item) => {
              const count =
                item === "All"
                  ? products.length
                  : products.filter((p) => p.category === item).length;

              return (
                <label
                  key={item}
                  className="flex cursor-pointer items-center justify-between gap-2 text-sm"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="product-category"
                      checked={category === item}
                      onChange={() => setCategory(item)}
                      className="h-4 w-4 accent-blue-600"
                    />
                    <span
                      className={
                        category === item
                          ? "font-semibold text-blue-700"
                          : "text-slate-600"
                      }
                    >
                      {item}
                    </span>
                  </span>
                  <span className="text-xs text-slate-400">{count}</span>
                </label>
              );
            })}
          </div>
        </FilterSection>

        <FilterSection title="Price Range" section="price">
          <div className="mb-4 flex items-center gap-2">
            <label className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
              <span className="block text-[10px] font-medium text-slate-400">
                Minimum
              </span>
              <span className="flex items-center text-sm font-bold text-slate-800">
                ৳
                <input
                  type="number"
                  min={0}
                  max={maxPrice}
                  value={minPrice}
                  onChange={(e) =>
                    setMinPrice(
                      Math.max(
                        0,
                        Math.min(Number(e.target.value) || 0, maxPrice)
                      )
                    )
                  }
                  className="w-full min-w-0 bg-transparent pl-1 outline-none"
                />
              </span>
            </label>
            <span className="text-slate-400">–</span>
            <label className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
              <span className="block text-[10px] font-medium text-slate-400">
                Maximum
              </span>
              <span className="flex items-center text-sm font-bold text-slate-800">
                ৳
                <input
                  type="number"
                  min={minPrice}
                  max={100000}
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(
                      Math.max(
                        minPrice,
                        Math.min(Number(e.target.value) || 0, 100000)
                      )
                    )
                  }
                  className="w-full min-w-0 bg-transparent pl-1 outline-none"
                />
              </span>
            </label>
          </div>

          <input
            aria-label="Maximum product price"
            type="range"
            min={1000}
            max={100000}
            step={500}
            value={Math.min(maxPrice, 100000)}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full cursor-pointer accent-blue-600"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>৳1,000</span>
            <span>৳100,000+</span>
          </div>
        </FilterSection>

        <FilterSection title="Brand" section="brand">
          <div className="space-y-3">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="h-4 w-4 rounded accent-blue-600"
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-4 text-slate-400">
            Demo products are matched by name. Brand filtering can be made
            precise with dedicated brand data.
          </p>
        </FilterSection>

        <FilterSection title="Customer Rating" section="rating">
          <div className="space-y-3">
            {ratingOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600"
              >
                <input
                  type="radio"
                  name="product-rating"
                  checked={selectedRating === option.value}
                  onChange={() => setSelectedRating(option.value)}
                  className="h-4 w-4 accent-blue-600"
                />
                <span className="flex items-center gap-1">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {option.label}
                </span>
              </label>
            ))}
            <button
              type="button"
              onClick={() => setSelectedRating(0)}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Any rating
            </button>
          </div>
        </FilterSection>

        <FilterSection title="Availability" section="stock">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={stockOnly}
              onChange={(e) => setStockOnly(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            <Package size={16} className="text-emerald-600" />
            In stock only
          </label>
        </FilterSection>

        <button
          type="button"
          onClick={clearFilters}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <RotateCcw size={15} />
          Reset Filters
        </button>
      </aside>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="mb-4 text-xs text-slate-400">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-600">
              {category === "All" ? "Products" : category}
            </span>
          </div>

          {banner ? (
            <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-blue-950 to-blue-800 text-white">
              <div className="grid min-h-57.5 items-center gap-5 p-6 sm:p-9 md:grid-cols-[1.2fr_0.8fr]">
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                    MRGADGETSBD COLLECTION
                  </p>
                  <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                    {banner.title}
                  </h1>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100 sm:text-base">
                    {banner.description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-white">
                    {filteredProducts.length} products to explore
                  </p>
                </div>

                <div className="relative mx-auto flex h-44 w-full max-w-sm items-center justify-center sm:h-52">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={banner.image}
                    alt={`${category} collection`}
                    className="h-full w-full object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
              <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full border border-white/10" />
            </section>
          ) : (
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                  Explore <span className="text-blue-600">Products</span>
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Discover the right gadgets for your lifestyle.
                </p>
              </div>
            </div>
          )}

          <div className="relative mt-5 w-full">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${category === "All" ? "products" : category.toLowerCase()}...`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-900">
                {products.length}
              </span>{" "}
              products
            </p>
            {activeFilterCount > 0 && (
              <p className="mt-1 text-xs text-blue-600">
                {activeFilterCount} filter group
                {activeFilterCount > 1 ? "s" : ""} applied
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm lg:hidden"
            >
              <Filter size={16} />
              Filter
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-xs text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="hidden items-center rounded-xl border border-slate-200 bg-white p-1 sm:flex">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setView("grid")}
                className={`rounded-lg p-2 ${view === "grid" ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                <LayoutGrid size={17} />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setView("list")}
                className={`rounded-lg p-2 ${view === "list" ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                <List size={17} />
              </button>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3">
              <ArrowUpDown size={15} className="shrink-0 text-slate-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Sort products"
                className="max-w-40 bg-transparent py-2.5 text-sm font-medium text-slate-700 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {activeFilterCount > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {category !== "All" && (
              <button
                type="button"
                onClick={() => setCategory("All")}
                className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                {category} <X size={13} />
              </button>
            )}

            {selectedBrands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                {brand} <X size={13} />
              </button>
            ))}

            {selectedRating > 0 && (
              <button
                type="button"
                onClick={() => setSelectedRating(0)}
                className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                {selectedRating}★ & above <X size={13} />
              </button>
            )}

            {stockOnly && (
              <button
                type="button"
                onClick={() => setStockOnly(false)}
                className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                In Stock <X size={13} />
              </button>
            )}

            {(minPrice > 0 || maxPrice < 100000) && (
              <button
                type="button"
                onClick={() => {
                  setMinPrice(0);
                  setMaxPrice(100000);
                }}
                className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
              >
                ৳{minPrice.toLocaleString()} – ৳{maxPrice.toLocaleString()}
                <X size={13} />
              </button>
            )}

            <button
              type="button"
              onClick={clearFilters}
              className="px-2 py-1 text-xs font-bold text-slate-500 underline hover:text-red-600"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          <div className="min-w-0">
            {filteredProducts.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
                    : "flex flex-col gap-4"
                }
              >
                {filteredProducts.map((product) => {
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
                      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 ${view === "list" ? "flex flex-col sm:flex-row" : ""
                        }`}
                    >
                      <div
                        className={`relative overflow-hidden bg-slate-50 ${view === "list"
                          ? "h-52 sm:h-48 sm:w-56 sm:shrink-0"
                          : "aspect-square"
                          }`}
                      >
                        <Link
                          href={`/products/${product.id}`}
                          aria-label={`View ${product.name}`}
                          className="block h-full w-full"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105 sm:p-6"
                          />
                        </Link>

                        {discount > 0 && (
                          <span className="absolute left-2 top-2 rounded-lg bg-red-500 px-2 py-1 text-[10px] font-extrabold text-white shadow-sm sm:left-3 sm:top-3 sm:text-xs">
                            -{discount}%
                          </span>
                        )}

                        {product.badge && (
                          <span className="absolute bottom-2 left-2 rounded-md bg-blue-600 px-2 py-1 text-[10px] font-bold text-white sm:bottom-3 sm:left-3 sm:text-xs">
                            {product.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          aria-label="Toggle wishlist"
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition sm:right-3 sm:top-3 sm:h-9 sm:w-9 ${wishlist.includes(product.id)
                            ? "border-red-100 bg-red-50 text-red-500"
                            : "border-slate-200 bg-white/90 text-slate-500 hover:text-red-500"
                            }`}
                        >
                          <Heart
                            size={17}
                            className={
                              wishlist.includes(product.id) ? "fill-current" : ""
                            }
                          />
                        </button>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:text-xs">
                          {product.category}
                        </p>

                        <Link
                          href={`/products/${product.id}`}
                          className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-slate-900 transition hover:text-blue-600 sm:text-base"
                        >
                          {product.name}
                        </Link>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="text-base font-extrabold text-slate-900 sm:text-lg">
                            ৳{product.price.toLocaleString("en-BD")}
                          </span>
                          {product.oldPrice > product.price && (
                            <span className="text-xs text-slate-400 line-through">
                              ৳{product.oldPrice.toLocaleString("en-BD")}
                            </span>
                          )}
                        </div>

                        <div className="mt-2 flex items-center gap-1">
                          <Star
                            size={13}
                            className="fill-amber-400 text-amber-400"
                          />
                          <span className="text-xs font-bold text-slate-700">
                            {product.rating ?? "New"}
                          </span>
                          {product.reviews !== undefined && (
                            <span className="text-xs text-slate-400">
                              ({product.reviews} reviews)
                            </span>
                          )}
                        </div>

                        <div className="mt-auto pt-4">
                          <button
                            type="button"
                            onClick={() => toggleCart(product.id)}
                            className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${cart.includes(product.id)
                              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                              }`}
                          >
                            {cart.includes(product.id) ? (
                              <>
                                <Check size={16} /> Added (Demo)
                              </>
                            ) : (
                              <>
                                <ShoppingCart size={16} /> Add to Cart
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Search size={28} />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  No products found
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  We couldn&apos;t find products matching your filters. Try
                  changing your search or clearing the filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-blue-100 bg-linear-to-r from-blue-50 to-white p-5 sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                MRGadgetsBD
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                Innovating Your Lifestyle
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Find your next favourite gadget in one place.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-100 lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-slate-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={20} className="text-blue-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Filter Products
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close filter drawer"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <FilterSidebar />
            </div>

            <div className="border-t border-slate-200 bg-white p-4">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-extrabold text-white transition hover:bg-blue-700"
              >
                Show {filteredProducts.length} Products
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );

}
export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
