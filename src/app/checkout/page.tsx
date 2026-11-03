
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { BANGLADESH_GEO } from "@/data/bangladesh-geo";

type CartProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  quantity: number;
};

type CheckoutForm = {
  fullName: string;
  phone: string;
  email: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  note: string;
  payment: string;
};

const CART_KEY = "mrgadgets-cart";
const ORDERS_KEY = "mrgadgets-orders";
const LAST_ORDER_KEY = "mrgadgets-last-order";

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState<CartProduct[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    phone: "",
    email: "",
    division: "",
    district: "",
    upazila: "",
    address: "",
    note: "",
    payment: "cod",
  });

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);

      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          const validCart = parsed.filter(
            (item): item is CartProduct =>
              item !== null &&
              typeof item === "object" &&
              typeof item.id === "number" &&
              typeof item.name === "string" &&
              typeof item.price === "number" &&
              Number.isFinite(item.price) &&
              item.price >= 0 &&
              typeof item.quantity === "number" &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0 &&
              typeof item.image === "string"
          );

          setCart(validCart);
        }
      }
    } catch {
      setCart([]);
    } finally {
      setLoaded(true);
    }
  }, []);

  const divisions = Object.keys(BANGLADESH_GEO);

  const selectedDivision = form.division
    ? BANGLADESH_GEO[
        form.division as keyof typeof BANGLADESH_GEO
      ]
    : undefined;

  const districts = selectedDivision
    ? Object.keys(selectedDivision)
    : [];

  const upazilas =
    selectedDivision && form.district
      ? selectedDivision[
          form.district as keyof typeof selectedDivision
        ] ?? []
      : [];

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleDivisionChange(
    event: ChangeEvent<HTMLSelectElement>
  ) {
    const division = event.target.value;

    setForm((previous) => ({
      ...previous,
      division,
      district: "",
      upazila: "",
    }));
  }

  function handleDistrictChange(
    event: ChangeEvent<HTMLSelectElement>
  ) {
    const district = event.target.value;

    setForm((previous) => ({
      ...previous,
      district,
      upazila: "",
    }));
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    if (cart.length === 0) {
      alert("তোমার Cart খালি। আগে পণ্য যোগ করো।");
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < 11 || phoneDigits.length > 14) {
      alert("সঠিক ফোন নম্বর দাও।");
      return;
    }

    if (
      !selectedDivision ||
      !districts.includes(form.district) ||
      !(upazilas as string[]).includes(form.upazila)
    ) {
      alert("সঠিক Division, District ও Upazila/Thana নির্বাচন করো।");
      return;
    }

    if (
      !form.fullName.trim() ||
      !form.address.trim()
    ) {
      alert("নাম ও সম্পূর্ণ ডেলিভারি ঠিকানা দাও।");
      return;
    }

    setSubmitting(true);

    const order = {
      orderId: `MRG-${Date.now()}`,
      customer: {
        ...form,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        note: form.note.trim(),
      },
      items: cart,
      subtotal,
      deliveryCharge: null,
      total: subtotal,
      paymentMethod: form.payment,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const savedOrders = localStorage.getItem(ORDERS_KEY);
      const parsedOrders: unknown = savedOrders
        ? JSON.parse(savedOrders)
        : [];

      const orders = Array.isArray(parsedOrders)
        ? parsedOrders
        : [];

      localStorage.setItem(
        ORDERS_KEY,
        JSON.stringify([...orders, order])
      );

      localStorage.setItem(
        LAST_ORDER_KEY,
        JSON.stringify(order)
      );

      localStorage.removeItem(CART_KEY);
      window.dispatchEvent(new Event("cartUpdated"));

      router.push("/order-success");
    } catch {
      alert(
        "অর্ডার সংরক্ষণ করা যায়নি। Browser storage পরীক্ষা করে আবার চেষ্টা করো।"
      );
      setSubmitting(false);
    }
  }

  if (!loaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-slate-500">
        Checkout loading...
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <ShoppingBag size={48} className="text-blue-600" />

        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
          Your Cart Is Empty
        </h1>

        <p className="mt-2 text-slate-500">
          Checkout করার আগে Cart-এ পণ্য যোগ করো।
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const selectClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-100";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            MRGadgetsBD
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-slate-500">
            Delivery information দিয়ে তোমার অর্ডার সম্পন্ন করো।
          </p>
        </div>

        <form
          onSubmit={placeOrder}
          className="grid items-start gap-6 lg:grid-cols-[1fr_380px]"
        >
          <div className="space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MapPin size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Delivery Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    তোমার যোগাযোগ ও ঠিকানা দাও।
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Name *

                  <input
                    required
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="তোমার পুরো নাম"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Phone Number *

                  <input
                    required
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="01XXXXXXXXX"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Email Address (Optional)

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Division *

                  <select
                    required
                    name="division"
                    value={form.division}
                    onChange={handleDivisionChange}
                    className={selectClass}
                  >
                    <option value="">বিভাগ নির্বাচন করো</option>

                    {divisions.map((division) => (
                      <option key={division} value={division}>
                        {division}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  District *

                  <select
                    required
                    name="district"
                    value={form.district}
                    onChange={handleDistrictChange}
                    disabled={!form.division}
                    className={selectClass}
                  >
                    <option value="">জেলা নির্বাচন করো</option>

                    {districts.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Upazila / Thana *

                  <select
                    required
                    name="upazila"
                    value={form.upazila}
                    onChange={handleChange}
                    disabled={!form.district}
                    className={selectClass}
                  >
                    <option value="">
                      উপজেলা / থানা নির্বাচন করো
                    </option>

                    {upazilas.map((upazila) => (
                      <option key={upazila} value={upazila}>
                        {upazila}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Full Delivery Address *

                  <textarea
                    required
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows={3}
                    autoComplete="street-address"
                    placeholder="বাড়ি, রোড, এলাকা ও অন্যান্য ঠিকানা"
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Order Note (Optional)

                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    rows={2}
                    placeholder="ডেলিভারি সম্পর্কে কোনো নির্দেশনা থাকলে লেখো"
                    className={`${inputClass} resize-y`}
                  />
                </label>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-extrabold text-slate-900">
                Payment Method
              </h2>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === "cod"}
                  onChange={handleChange}
                  className="mt-1 accent-blue-600"
                />

                <div>
                  <p className="font-bold text-slate-900">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    পণ্য হাতে পেয়ে টাকা পরিশোধ করবে।
                  </p>
                </div>
              </label>

              <div className="mt-3 flex items-start gap-3 rounded-2xl border border-slate-200 p-4 opacity-60">
                <input
                  type="radio"
                  disabled
                  className="mt-1"
                />

                <div>
                  <p className="font-bold text-slate-800">
                    Online Payment
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Online payment এখনো চালু করা হয়নি।
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Order Summary
            </h2>

            <div className="mt-5 max-h-72 space-y-4 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-bold text-slate-800">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Qty: {item.quantity}
                    </p>

                    <p className="mt-1 text-sm font-bold text-blue-600">
                      ৳
                      {(item.price * item.quantity).toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Subtotal</span>

                <span className="font-semibold text-slate-900">
                  ৳{subtotal.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Delivery Charge</span>

                <span className="text-xs font-semibold text-slate-500">
                  Confirmed separately
                </span>
              </div>

              <div className="flex justify-between gap-3 border-t border-dashed border-slate-200 pt-4">
                <span className="font-bold text-slate-900">
                  Total Product Price
                </span>

                <span className="text-xl font-extrabold text-blue-600">
                  ৳{subtotal.toLocaleString("en-BD")}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || cart.length === 0}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CheckCircle2 size={20} />

              {submitting ? "Placing Order..." : "Place Order"}
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-slate-400">
              অর্ডার দেওয়ার আগে তোমার ঠিকানা ও ফোন নম্বর যাচাই করে নাও।
            </p>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <ShieldCheck size={19} className="shrink-0 text-blue-600" />
                Order saved in this browser for this demo
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <Truck size={19} className="shrink-0 text-blue-600" />
                Delivery details saved with your order
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <Package size={19} className="shrink-0 text-blue-600" />
                Cash on delivery selected
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
