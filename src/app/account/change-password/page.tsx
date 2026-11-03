
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
    CheckCircle2,
    AlertCircle,
    KeyRound,
} from "lucide-react";

export default function ChangePasswordPage() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"success" | "error">(
        "error"
    );

    const requirements = [
        {
            label: "At least 8 characters",
            valid: newPassword.length >= 8,
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(newPassword),
        },
        {
            label: "One lowercase letter",
            valid: /[a-z]/.test(newPassword),
        },
        {
            label: "One number",
            valid: /[0-9]/.test(newPassword),
        },
        {
            label: "One special character",
            valid: /[^A-Za-z0-9]/.test(newPassword),
        },
    ];

    const allRequirementsMet = requirements.every(
        (requirement) => requirement.valid
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setMessage("");

        if (!currentPassword || !newPassword || !confirmPassword) {
            setMessageType("error");
            setMessage("Please fill in all password fields.");
            return;
        }

        if (!allRequirementsMet) {
            setMessageType("error");
            setMessage("Please meet all new password requirements.");
            return;
        }

        if (newPassword === currentPassword) {
            setMessageType("error");
            setMessage("Your new password must be different from the current password.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessageType("error");
            setMessage("New password and confirm password do not match.");
            return;
        }

        setMessageType("success");
        setMessage(
            "Validation successful! Real password changes will be enabled after backend integration."
        );

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10";

    const renderPasswordField = (
        label: string,
        value: string,
        setValue: (value: string) => void,
        visible: boolean,
        toggleVisible: () => void,
        placeholder: string
    ) => (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <div className="relative">
                <input
                    type={visible ? "text" : "password"}
                    value={value}
                    onChange={(event) => {
                        setValue(event.target.value);
                        setMessage("");
                    }}
                    placeholder={placeholder}
                    autoComplete="new-password"
                    className={inputClass}
                />

                <button
                    type="button"
                    onClick={toggleVisible}
                    aria-label={visible ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
        </div>
    );

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/account"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
                >
                    <ArrowLeft size={17} />
                    Back to My Account
                </Link>

                <div className="mt-7 grid gap-6 lg:grid-cols-3">
                    {/* Left information panel */}
                    <aside className="rounded-3xl bg-slate-950 p-7 text-white sm:p-9 lg:col-span-1">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                            <LockKeyhole size={28} />
                        </div>

                        <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                            Account Security
                        </p>

                        <h1 className="mt-3 text-3xl font-bold leading-tight">
                            Keep your account secure.
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-slate-300">
                            Use a strong, unique password to help protect your
                            personal information and shopping activity.
                        </p>

                        <div className="mt-8 space-y-5">
                            <div className="flex gap-3">
                                <ShieldCheck className="mt-0.5 shrink-0 text-blue-300" size={21} />
                                <div>
                                    <p className="text-sm font-semibold">Stronger protection</p>
                                    <p className="mt-1 text-xs leading-5 text-slate-400">
                                        Avoid passwords that are easy to guess.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <KeyRound className="mt-0.5 shrink-0 text-blue-300" size={21} />
                                <div>
                                    <p className="text-sm font-semibold">Unique password</p>
                                    <p className="mt-1 text-xs leading-5 text-slate-400">
                                        Do not reuse passwords from other websites.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
                            <p className="text-xs leading-6 text-slate-300">
                                MRGadgetsBD will connect this form to secure
                                server-side password verification when the backend
                                is implemented.
                            </p>
                        </div>
                    </aside>

                    {/* Password form */}
                    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-9 lg:col-span-2">
                        <div className="border-b border-slate-100 pb-6">
                            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                                Change Password
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Update your password using the form below.
                            </p>
                        </div>

                        {message && (
                            <div
                                role="status"
                                className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${messageType === "success"
                                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                        : "border-red-200 bg-red-50 text-red-700"
                                    }`}
                            >
                                {messageType === "success" ? (
                                    <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                                ) : (
                                    <AlertCircle size={19} className="mt-0.5 shrink-0" />
                                )}
                                <p>{message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                            {renderPasswordField(
                                "Current Password",
                                currentPassword,
                                setCurrentPassword,
                                showCurrent,
                                () => setShowCurrent(!showCurrent),
                                "Enter your current password"
                            )}

                            <div className="border-t border-slate-100 pt-6">
                                <div className="mb-5">
                                    <h3 className="text-sm font-bold text-slate-900">
                                        Create a new password
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Make sure it meets all security requirements.
                                    </p>
                                </div>

                                {renderPasswordField(
                                    "New Password",
                                    newPassword,
                                    setNewPassword,
                                    showNew,
                                    () => setShowNew(!showNew),
                                    "Enter your new password"
                                )}

                                {newPassword && (
                                    <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                                        <p className="mb-3 text-xs font-bold text-slate-700">
                                            Password requirements
                                        </p>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {requirements.map((requirement) => (
                                                <div
                                                    key={requirement.label}
                                                    className={`flex items-center gap-2 text-xs ${requirement.valid
                                                            ? "text-emerald-700"
                                                            : "text-slate-500"
                                                        }`}
                                                >
                                                    <CheckCircle2 size={15} />
                                                    {requirement.label}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="mt-6">
                                    {renderPasswordField(
                                        "Confirm New Password",
                                        confirmPassword,
                                        setConfirmPassword,
                                        showConfirm,
                                        () => setShowConfirm(!showConfirm),
                                        "Re-enter your new password"
                                    )}

                                    {confirmPassword && (
                                        <p
                                            className={`mt-2 text-xs ${confirmPassword === newPassword
                                                    ? "text-emerald-700"
                                                    : "text-red-600"
                                                }`}
                                        >
                                            {confirmPassword === newPassword
                                                ? "Passwords match"
                                                : "Passwords do not match"}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                                <Link
                                    href="/account"
                                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    <LockKeyhole size={17} />
                                    Update Password
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
