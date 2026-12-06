"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, formatMoney, todayISO } from "@/app/lib/ui";

export interface ExpenseFormValues {
    description: string;
    amount: number;
    category: string;
    date: string;
}

interface Props {
    initial?: Partial<ExpenseFormValues>;
    mode: "create" | "edit";
    cancelHref: string;
    onSubmit: (values: ExpenseFormValues) => Promise<void>;
}

type Errors = Partial<Record<keyof ExpenseFormValues, string>>;

export default function ExpenseForm({ initial, mode, cancelHref, onSubmit }: Props) {
    const [description, setDescription] = useState(initial?.description ?? "");
    const [amount, setAmount] = useState(initial?.amount ? String(initial.amount) : "");
    const [category, setCategory] = useState(initial?.category ?? "");
    const [date, setDate] = useState(initial?.date ?? "");
    const [errors, setErrors] = useState<Errors>({});
    const [submitting, setSubmitting] = useState(false);
    const [serverError, setServerError] = useState("");

    const amountNumber = Number(amount);

    function validate(): Errors {
        const e: Errors = {};
        if (description.trim().length < 2) e.description = "Kamida 2 ta belgi kiriting";
        if (!amount || !Number.isFinite(amountNumber) || amountNumber <= 0) e.amount = "Musbat summa kiriting";
        if (!category) e.category = "Kategoriyani tanlang";
        return e;
    }

    async function handleSubmit(ev: React.FormEvent) {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length) return;
        setSubmitting(true);
        setServerError("");
        try {
            await onSubmit({ description: description.trim(), amount: amountNumber, category, date: date || todayISO() });
        } catch {
            setServerError("Saqlashda xatolik yuz berdi. Qaytadan urinib ko'ring.");
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <Field label="Tavsif" error={errors.description} htmlFor="description">
                <input
                    id="description"
                    className="input"
                    placeholder="Masalan: Tushlik"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    autoFocus={mode === "create"}
                    maxLength={80}
                />
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
                <Field
                    label="Summa"
                    error={errors.amount}
                    htmlFor="amount"
                    hint={amountNumber > 0 ? formatMoney(amountNumber) : undefined}
                >
                    <div className="relative">
                        <input
                            id="amount"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            step={1000}
                            className="input pr-14"
                            placeholder="0"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                        <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-slate-400">
                            so&apos;m
                        </span>
                    </div>
                </Field>

                <Field
                    label="Sana"
                    error={errors.date}
                    htmlFor="date"
                    hint={mode === "edit" ? "Tahrirlashda sana o'zgarmaydi" : "Bo'sh qoldirilsa — bugungi sana"}
                >
                    <input
                        id="date"
                        type="date"
                        className="input"
                        value={date}
                        disabled={mode === "edit"}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </Field>
            </div>

            <Field label="Kategoriya" error={errors.category}>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                    {CATEGORIES.map((c) => {
                        const active = category === c.name;
                        return (
                            <button
                                type="button"
                                key={c.name}
                                onClick={() => setCategory(c.name)}
                                aria-pressed={active}
                                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                                    active
                                        ? "border-indigo-500 bg-indigo-50 text-indigo-800 ring-4 ring-indigo-100"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                                }`}
                            >
                                <span className="text-lg">{c.emoji}</span>
                                <span className="truncate font-medium">{c.name}</span>
                            </button>
                        );
                    })}
                </div>
            </Field>

            {serverError && (
                <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{serverError}</p>
            )}

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                <Link href={cancelHref} className="btn-ghost">
                    Bekor qilish
                </Link>
                <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? "Saqlanmoqda…" : mode === "create" ? "Xarajat qo'shish" : "O'zgarishlarni saqlash"}
                </button>
            </div>
        </form>
    );
}

function Field({
    label,
    error,
    hint,
    htmlFor,
    children,
}: {
    label: string;
    error?: string;
    hint?: string;
    htmlFor?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
                {label}
            </label>
            {children}
            {error ? (
                <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>
            ) : hint ? (
                <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
            ) : null}
        </div>
    );
}
