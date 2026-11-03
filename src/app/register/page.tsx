
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Check,
  Mail,
  UserRound,
  LockKeyhole,
} from "lucide-react";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!agreeTerms) {
      setMessage("Please agree to the Terms & Conditions.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return;
    }

    setMessage(
      "Registration UI is ready. Account creation will work after Backend integration."
    );
  }

  return (
    <main className="min-h-screen bg-[#172b49] px-3 py-6 sm:px-6 sm:py-10 lg:flex lg:items-center lg:justify-center">
      <div className="mx-auto grid w-full max-w-280 overflow-hidden rounded-[28px] border-[5px] border-white bg-white shadow-2xl lg:min-h-[700px] lg:grid-cols-[0.92fr_1.08fr]">
        {/* Left technology visual */}
        <section className="relative hidden min-h-175 overflow-hidden bg-[#091329] lg:block">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div className="absolute inset-0 bg-linear-to-b from-[#071124]/65 via-[#071124]/15 to-[#071124]/95" />

          <div className="absolute inset-0 bg-linear-to-tr from-blue-950/60 via-transparent to-cyan-300/10" />

          <div className="relative flex h-full min-h-175 flex-col justify-between p-9 xl:p-12">
            <Link href="/" className="flex w-fit items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/30 bg-white/10 text-white backdrop-blur-md">
                <span className="text-xl font-black">M</span>
              </div>

              <div>
                <p className="text-lg font-bold tracking-tight text-white">
                  MRGadgetsBD
                </p>
                <p className="text-[9px] font-semibold tracking-[0.22em] text-blue-100">
                  INNOVATING YOUR LIFESTYLE
                </p>
              </div>
            </Link>

            <div className="max-w-sm">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                Discover smarter living
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
                Your next
                <br />
                favourite gadget
                <br />
                <span className="text-cyan-200">starts here.</span>
              </h2>

              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-200">
                Explore technology, discover new possibilities and make
                everyday life smarter with MRGadgetsBD.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#10203b] bg-slate-200 text-xs font-bold text-slate-700">
                    M
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#10203b] bg-blue-200 text-xs font-bold text-blue-900">
                    R
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#10203b] bg-cyan-200 text-xs font-bold text-cyan-900">
                    G
                  </div>
                </div>

                <p className="text-xs leading-5 text-slate-200">
                  A smarter shopping
                  <br />
                  experience awaits.
                </p>
              </div>
            </div>

            <p className="text-[10px] tracking-wide text-slate-300">
              © {new Date().getFullYear()} MRGadgetsBD
            </p>
          </div>
        </section>

        {/* Right registration form */}
        <section className="flex items-center justify-center bg-white px-5 py-8 sm:px-10 sm:py-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-105">
            <Link
              href="/"
              aria-label="Back to homepage"
              className="mb-7 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100"
            >
              <ArrowLeft size={17} />
            </Link>

            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2 lg:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <span className="font-black">M</span>
                </div>
                <span className="font-bold text-slate-900">
                  MRGadgets<span className="text-blue-700">BD</span>
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-[38px]">
                Create an Account
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-slate-900 underline underline-offset-2 hover:text-blue-700"
                >
                  Log in
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-xs font-medium text-slate-800"
                  >
                    First Name
                  </label>
                  <div className="relative">
                    <UserRound
                      size={15}
                      className="absolute left-3 top-1/2 hidden -translate-y-1/2 text-slate-400 sm:block"
                    />
                    <input
                      id="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 sm:pl-9"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-xs font-medium text-slate-800"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium text-slate-800"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-medium text-slate-800"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-900"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400">
                  Use at least 8 characters.
                </p>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-black px-5 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-300"
              >
                Create Account
              </button>

              <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-slate-600">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-black"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-semibold text-slate-900 underline underline-offset-2"
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-slate-900 underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {message && (
                <p
                  role="status"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-700"
                >
                  {message}
                </p>
              )}
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs text-slate-400">or continue with</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setMessage("Google sign-in চালু করতে Backend/OAuth প্রয়োজন।")
                }
                className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-3 py-3 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5Z" />
                  <path fill="#4285F4" d="M46.1 24.5c0-1.6-.2-3.2-.5-4.7H24v9h12.4c-.6 2.9-2.3 5.4-4.8 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.3Z" />
                  <path fill="#FBBC05" d="M10.4 28.6a14.5 14.5 0 0 1 0-9.2l-7.8-6.1a24 24 0 0 0 0 21.4l7.8-6.1Z" />
                  <path fill="#34A853" d="M24 48c6.5 0 12-2.1 16-6.2l-7.6-5.9c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48Z" />
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                onClick={() =>
                  setMessage("Facebook sign-in চালু করতে Backend/OAuth প্রয়োজন।")
                }
                className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-3 py-3 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.08V12h3.045V9.36c0-3.005 1.79-4.665 4.53-4.665 1.312 0 2.685.234 2.685.234v2.95h-1.512c-1.49 0-1.953.925-1.953 1.875V12h3.322l-.531 3.47h-2.79v8.38A12.003 12.003 0 0 0 24 12Z" />
                </svg>
                Continue with Facebook
              </button>
            </div>

            <p className="mt-7 text-center text-[11px] text-slate-400">
              By creating an account, you agree to our store policies.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
