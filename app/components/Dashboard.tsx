"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ExpenseList from "@/app/components/ExpenseList";
import { categoryMeta, fetchAllExpenses, formatDate, formatMoney, type Expense } from "@/app/lib/ui";

export default function Dashboard() {
    const [expenses, setExpenses] = useState<Expense[] | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetchAllExpenses()
            .then(setExpenses)
            .catch(() => setError(true));
    }, []);

    const stats = useMemo(() => {
        if (!expenses) return null;
        const total = expenses.reduce((s, e) => s + e.amount, 0);
        const biggest = expenses.reduce<Expense | null>((m, e) => (!m || e.amount > m.amount ? e : m), null);
        const byCategory = new Map<string, number>();
        for (const e of expenses) byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
        const categories = [...byCategory.entries()]
            .map(([name, sum]) => ({ name, sum, share: total ? sum / total : 0 }))
            .sort((a, b) => b.sum - a.sum);
        const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 5);
        return { total, count: expenses.length, avg: expenses.length ? total / expenses.length : 0, biggest, categories, recent };
    }, [expenses]);

    if (error) {
        return (
            <div className="card p-10 text-center text-slate-600">
                Ma&apos;lumotlarni yuklashda xatolik yuz berdi. Sahifani yangilang.
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-emerald-500 p-6 text-white shadow-xl shadow-indigo-600/20 sm:p-10">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-medium text-indigo-100">Umumiy xarajatlar</p>
                        {stats ? (
                            <p className="animate-fade-up mt-2 text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
                                {formatMoney(stats.total)}
                            </p>
                        ) : (
                            <div className="mt-3 h-12 w-72 animate-pulse rounded-xl bg-white/20" />
                        )}
                        <p className="mt-2 text-sm text-indigo-100">
                            {stats ? `${stats.count} ta xarajat yozuvi` : "Yuklanmoqda…"}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/expenses" className="btn bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25">
                            Barchasini ko&apos;rish
                        </Link>
                        <Link href="/expenses/add" className="btn bg-white text-indigo-700 shadow hover:bg-indigo-50">
                            + Qo&apos;shish
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stat cards */}
            <section className="grid gap-4 sm:grid-cols-3">
                <StatCard label="Xarajatlar soni" value={stats ? `${stats.count} ta` : null} icon="🧾" />
                <StatCard label="O'rtacha xarajat" value={stats ? formatMoney(stats.avg) : null} icon="📊" />
                <StatCard
                    label="Eng katta xarajat"
                    value={stats?.biggest ? formatMoney(stats.biggest.amount) : stats ? "—" : null}
                    sub={stats?.biggest ? `${stats.biggest.description} · ${formatDate(stats.biggest.date)}` : undefined}
                    icon="🔥"
                />
            </section>

            <section className="grid gap-6 lg:grid-cols-5">
                {/* Category breakdown */}
                <div className="card p-5 sm:p-6 lg:col-span-2">
                    <h2 className="font-semibold text-slate-900">Kategoriyalar bo&apos;yicha</h2>
                    <p className="text-sm text-slate-500">Xarajatlar ulushi</p>

                    {stats ? (
                        <>
                            <Donut categories={stats.categories} total={stats.total} />
                            <ul className="mt-6 space-y-3">
                                {stats.categories.map((c) => {
                                    const meta = categoryMeta(c.name);
                                    return (
                                        <li key={c.name}>
                                            <Link
                                                href={`/expenses?category=${encodeURIComponent(c.name)}`}
                                                className="group block"
                                            >
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="flex items-center gap-2 font-medium text-slate-700 group-hover:text-indigo-600">
                                                        <span>{meta.emoji}</span>
                                                        {c.name}
                                                    </span>
                                                    <span className="tabular-nums text-slate-500">
                                                        {(c.share * 100).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                                                    <div
                                                        className="h-full rounded-full transition-all duration-700"
                                                        style={{ width: `${Math.max(c.share * 100, 2)}%`, backgroundColor: meta.color }}
                                                    />
                                                </div>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </>
                    ) : (
                        <div className="mt-6 space-y-4">
                            <div className="mx-auto h-44 w-44 animate-pulse rounded-full bg-slate-100" />
                            {Array.from({ length: 5 }, (_, i) => (
                                <div key={i} className="h-6 animate-pulse rounded bg-slate-100" />
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent */}
                <div className="card overflow-hidden lg:col-span-3">
                    <div className="flex items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
                        <div>
                            <h2 className="font-semibold text-slate-900">So&apos;nggi xarajatlar</h2>
                            <p className="text-sm text-slate-500">Eng oxirgi 5 ta yozuv</p>
                        </div>
                        <Link href="/expenses?sort=date-desc" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                            Hammasi →
                        </Link>
                    </div>
                    <div className="mt-3">
                        <ExpenseList expenses={stats?.recent ?? []} loading={!stats} />
                    </div>
                </div>
            </section>
        </div>
    );
}

function StatCard({ label, value, sub, icon }: { label: string; value: string | null; sub?: string; icon: string }) {
    return (
        <div className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl">{icon}</span>
            <div className="min-w-0">
                <p className="text-sm text-slate-500">{label}</p>
                {value === null ? (
                    <div className="mt-1.5 h-6 w-28 animate-pulse rounded bg-slate-100" />
                ) : (
                    <p className="animate-fade-up mt-0.5 text-xl font-semibold tabular-nums text-slate-900">{value}</p>
                )}
                {sub && <p className="mt-0.5 truncate text-xs text-slate-500">{sub}</p>}
            </div>
        </div>
    );
}

function Donut({ categories, total }: { categories: { name: string; share: number }[]; total: number }) {
    let acc = 0;
    const stops = categories
        .map((c) => {
            const from = acc * 360;
            acc += c.share;
            return `${categoryMeta(c.name).color} ${from}deg ${acc * 360}deg`;
        })
        .join(", ");

    return (
        <div className="relative mx-auto mt-6 h-44 w-44">
            <div
                className="h-full w-full rounded-full"
                style={{ background: categories.length ? `conic-gradient(${stops})` : "#f1f5f9" }}
            />
            <div className="absolute inset-5 grid place-items-center rounded-full bg-white text-center shadow-inner">
                <div>
                    <p className="text-xs text-slate-500">Jami</p>
                    <p className="text-sm font-semibold tabular-nums text-slate-900">{formatMoney(total)}</p>
                </div>
            </div>
        </div>
    );
}
