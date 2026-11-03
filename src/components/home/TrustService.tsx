import {
  ShieldCheck,
  Truck,
  CreditCard,
  Headset,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: ShieldCheck,
    title: "Genuine Products",
    description:
      "Shop with confidence with product authenticity as our priority.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Convenient delivery options to get your orders to your doorstep.",
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description:
      "Choose from available payment methods for a smooth checkout.",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "We're here to help with your product and order-related questions.",
    color: "bg-sky-50 text-sky-700",
  },
];

export default function TrustService() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-352.5 px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700 shadow-sm sm:text-xs">
            <BadgeCheck size={15} />
            The MRGadgetsBD Promise
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl">
            Shopping You Can Feel Good About
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-500 sm:text-sm">
            A better shopping experience starts with clear information,
            convenient service and support when you need it.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${service.color} transition duration-300 group-hover:scale-105 sm:h-14 sm:w-14`}
                >
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <h3 className="mt-4 text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                  {service.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Service information banner */}
        <div className="mt-7 flex flex-col gap-4 rounded-xl bg-[#0B1F3A] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-lg font-extrabold text-white sm:text-xl">
              Need help choosing the right gadget?
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm">
              Contact our team for assistance with products and orders.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-bold text-[#0B1F3A] transition hover:bg-cyan-50 sm:text-sm"
          >
            Contact Us
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="mt-4 text-center text-[10px] leading-5 text-slate-500 sm:text-xs">
          Delivery coverage, warranty terms, payment options and support
          availability will be confirmed before launch.
        </p>
      </div>
    </section>
  );
}