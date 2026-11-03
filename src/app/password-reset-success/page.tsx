
import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    LockKeyhole,
    ShieldCheck,
    ShoppingBag,
} from "lucide-react";

export default function PasswordResetSuccessPage() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/60 sm:p-9">
                <Link
                    href="/"
                    className="mb-9 inline-flex items-center gap-2"
                >
                    <ShoppingBag size={22} className="text-blue-700" />
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        MRGadgets<span className="text-blue-700">BD</span>
                    </span>
                </Link>

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <CheckCircle2 size={36} strokeWidth={1.8} />
                    </div>
                </div>

                <h1 className="mt-7 text-2xl font-bold tracking-tight text-slate-900">
                    Password Reset Successful!
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                    Your password has been updated successfully. You can now sign in
                    using your new password.
                </p>

                <div className="mt-7 rounded-xl border border-slate-100 bg-slate-50 p-4 text-left">
                    <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm">
                            <LockKeyhole size={19} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Your account is ready
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Keep your new password private and never share it with anyone.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck size={15} className="text-green-600" />
                    Your account security matters to us.
                </div>

                <Link
                    href="/login"
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-700/20"
                >
                    Continue to Sign In
                    <ArrowRight size={17} />
                </Link>

                <Link
                    href="/"
                    className="mt-5 inline-block text-sm font-medium text-slate-500 transition hover:text-blue-700"
                >
                    Back to Homepage
                </Link>
            </section>
        </main>
    );
}
