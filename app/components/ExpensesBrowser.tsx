"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ExpenseList from "@/app/components/ExpenseList";
import ConfirmDialog from "@/app/components/ConfirmDialog";
import { CATEGORIES, SORT_OPTIONS, formatMoney, type Expense, type ExpensesResponse } from "@/app/lib/ui";

const FILTER_KEYS = ["search", "category", "minAmount", "maxAmount", "sort", "page"] as const;

export default function ExpensesBrowser() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const query = searchParams.toString();

    const category = searchParams.get("category") ?? "";
    const sort = searchParams.get("sort") ?? "";
    const page = Number(searchParams.get("page")) || 1;

    const [search, setSearch] = useState(searchParams.get("search") ?? "");
    const [minAmount, setMinAmount] = useState(searchParams.get("minAmount") ?? "");
    const [maxAmount, setMaxAmount] = useState(searchParams.get("maxAmount") ?? "");
    const [data, setData] = useState<ExpensesResponse | null>(null);
    const [loadedKey, setLoadedKey] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [toDelete, setToDelete] = useState<Expense | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState("");

    const updateParams = useCallback(
        (changes: Record<string, string>, resetPage = true) => {
            const params = new URLSearchParams(window.location.search);
            for (const [k, v] of Object.entries(changes)) {
                if (v) params.set(k, v);
                else params.delete(k);
            }
            if (resetPage && !("page" in changes)) params.delete("page");
            const qs = params.toString();
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
        },
        [pathname, router],
    );

    // Matnli maydonlar uchun debounce
    useEffect(() => {
        const t = setTimeout(() => {
            const current = new URLSearchParams(window.location.search);
            if (
                (current.get("search") ?? "") !== search ||
                (current.get("minAmount") ?? "") !== minAmount ||
                (current.get("maxAmount") ?? "") !== maxAmount
            ) {
                updateParams({ search, minAmount, maxAmount });
            }
        }, 350);
        return () => clearTimeout(t);
    }, [search, minAmount, maxAmount, updateParams]);

    // Ma'lumotlarni yuklash
    useEffect(() => {
        const controller = new AbortController();
        const params = new URLSearchParams(query);
        const apiParams = new URLSearchParams();
        for (const key of FILTER_KEYS) {
            const v = params.get(key);
            if (v) apiParams.set(key, v);
        }
        const key = `${query}|${reloadKey}`;
        fetch(`/api/expenses?${apiParams}`, { signal: controller.signal, cache: "no-store" })
            .then((r) => r.json())
            .then((json: ExpensesResponse) => {
                setData(json);
                setLoadedKey(key);
            })
            .catch((err) => {
                if (err.name !== "AbortError") setLoadedKey(key);
            });
        return () => controller.abort();
    }, [query, reloadKey]);

    // Agar o'chirishdan keyin sahifa bo'sh qolsa — oldingi sahifaga qaytish
    useEffect(() => {
        if (data && data.expenses.length === 0 && page > 1 && data.totalPages > 0) {
            updateParams({ page: String(data.totalPages) }, false);
        }
    }, [data, page, updateParams]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(""), 2500);
        return () => clearTimeout(t);
    }, [toast]);

    async function confirmDelete() {
        if (!toDelete) return;
        setDeleting(true);
        try {
            await fetch(`/api/expenses/${toDelete.id}`, { method: "DELETE" });
            setToast(`"${toDelete.description}" o'chirildi`);
            setToDelete(null);
            setReloadKey((k) => k + 1);
        } finally {
            setDeleting(false);
        }
    }

    const loading = loadedKey !== `${query}|${reloadKey}`;
    const hasFilters = Boolean(search || category || minAmount || maxAmount || sort);
    const pageTotal = data?.expenses.reduce((s, e) => s + e.amount, 0) ?? 0;

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Xarajatlar</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        {data ? `${data.total} ta yozuv topildi` : "Yuklanmoqda…"}
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="card space-y-4 p-4 sm:p-5">
                <div className="relative">
                    <svg className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input
                        className="input pl-10"
                        placeholder="Tavsif bo'yicha qidirish…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Qidirish"
                    />
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <select
                        className="input"
                        value={category}
                        onChange={(e) => updateParams({ category: e.target.value })}
                        aria-label="Kategoriya"
                    >
                        <option value="">Barcha kategoriyalar</option>
                        {CATEGORIES.map((c) => (
                            <option key={c.name} value={c.name}>
                                {c.emoji} {c.name}
                            </option>
                        ))}
                    </select>
                    <input
                        className="input"
                        type="number"
                        min={0}
                        placeholder="Min summa"
                        value={minAmount}
                        onChange={(e) => setMinAmount(e.target.value)}
                        aria-label="Minimal summa"
                    />
                    <input
                        className="input"
                        type="number"
                        min={0}
                        placeholder="Max summa"
                        value={maxAmount}
                        onChange={(e) => setMaxAmount(e.target.value)}
                        aria-label="Maksimal summa"
                    />
                    <select
                        className="input"
                        value={sort}
                        onChange={(e) => updateParams({ sort: e.target.value })}
                        aria-label="Saralash"
                    >
                        {SORT_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Quick category chips */}
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                    <Chip active={!category} onClick={() => updateParams({ category: "" })}>
                        Hammasi
                    </Chip>
                    {CATEGORIES.map((c) => (
                        <Chip key={c.name} active={category === c.name} onClick={() => updateParams({ category: c.name })}>
                            {c.emoji} {c.name}
                        </Chip>
                    ))}
                </div>

                {hasFilters && (
                    <div className="flex justify-end">
                        <button
                            type="button"
                            className="text-sm font-medium text-slate-500 hover:text-rose-600"
                            onClick={() => {
                                setSearch("");
                                setMinAmount("");
                                setMaxAmount("");
                                router.replace(pathname, { scroll: false });
                            }}
                        >
                            ✕ Filtrlarni tozalash
                        </button>
                    </div>
                )}
            </div>

            {/* List */}
            <div className="card overflow-hidden">
                <ExpenseList expenses={data?.expenses ?? []} loading={loading && !data} onDelete={setToDelete} />
                {data && data.expenses.length > 0 && (
                    <div className={`flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-sm sm:px-5 ${loading ? "opacity-60" : ""}`}>
                        <span className="text-slate-500">Sahifadagi jami</span>
                        <span className="font-semibold tabular-nums text-slate-900">{formatMoney(pageTotal)}</span>
                    </div>
                )}
            </div>

            {data && data.totalPages > 1 && (
                <Pagination
                    page={data.page}
                    totalPages={data.totalPages}
                    onChange={(p) => updateParams({ page: p === 1 ? "" : String(p) }, false)}
                />
            )}

            <ConfirmDialog
                open={toDelete !== null}
                title="Xarajatni o'chirasizmi?"
                message={
                    <>
                        <b className="text-slate-800">{toDelete?.description}</b> ({toDelete && formatMoney(toDelete.amount)}) butunlay
                        o&apos;chiriladi.
                    </>
                }
                busy={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setToDelete(null)}
            />

            {toast && (
                <div className="animate-fade-up fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
                    ✓ {toast}
                </div>
            )}
        </div>
    );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                active
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            }`}
        >
            {children}
        </button>
    );
}

function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
    const pages: (number | "…")[] = [];
    for (let p = 1; p <= totalPages; p++) {
        if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
        else if (pages[pages.length - 1] !== "…") pages.push("…");
    }

    return (
        <nav className="flex items-center justify-center gap-1.5" aria-label="Sahifalash">
            <button type="button" className="btn-ghost px-3" disabled={page <= 1} onClick={() => onChange(page - 1)}>
                ← <span className="hidden sm:inline">Oldingi</span>
            </button>
            {pages.map((p, i) =>
                p === "…" ? (
                    <span key={`e${i}`} className="px-2 text-slate-400">
                        …
                    </span>
                ) : (
                    <button
                        type="button"
                        key={p}
                        onClick={() => onChange(p)}
                        aria-current={p === page ? "page" : undefined}
                        className={`h-10 min-w-10 rounded-xl px-3 text-sm font-medium transition ${
                            p === page ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-white hover:shadow-sm"
                        }`}
                    >
                        {p}
                    </button>
                ),
            )}
            <button type="button" className="btn-ghost px-3" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
                <span className="hidden sm:inline">Keyingi</span> →
            </button>
        </nav>
    );
}
