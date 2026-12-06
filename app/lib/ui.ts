import type { Expense } from "@/app/data/expenses";

export type { Expense };

export interface ExpensesResponse {
    expenses: Expense[];
    total: number;
    totalPages: number;
    page: number;
}

export interface CategoryMeta {
    name: string;
    emoji: string;
    /** Tailwind classes for badge background + text */
    badge: string;
    /** Hex color for bars / dots */
    color: string;
}

export const CATEGORIES: CategoryMeta[] = [
    { name: "Oziq-ovqat", emoji: "🍞", badge: "bg-amber-100 text-amber-800", color: "#f59e0b" },
    { name: "Transport", emoji: "🚕", badge: "bg-sky-100 text-sky-800", color: "#0ea5e9" },
    { name: "Kommunal", emoji: "💡", badge: "bg-yellow-100 text-yellow-800", color: "#eab308" },
    { name: "Ta'lim", emoji: "📚", badge: "bg-indigo-100 text-indigo-800", color: "#6366f1" },
    { name: "Kiyim-kechak", emoji: "🧥", badge: "bg-pink-100 text-pink-800", color: "#ec4899" },
    { name: "Salomatlik", emoji: "💊", badge: "bg-rose-100 text-rose-800", color: "#f43f5e" },
    { name: "Aloqa", emoji: "📱", badge: "bg-cyan-100 text-cyan-800", color: "#06b6d4" },
    { name: "Ko'ngilochar", emoji: "🎬", badge: "bg-purple-100 text-purple-800", color: "#a855f7" },
    { name: "Uy-ro'zg'or", emoji: "🏠", badge: "bg-orange-100 text-orange-800", color: "#f97316" },
    { name: "Sport", emoji: "🏋️", badge: "bg-emerald-100 text-emerald-800", color: "#10b981" },
    { name: "Shaxsiy parvarish", emoji: "💈", badge: "bg-teal-100 text-teal-800", color: "#14b8a6" },
    { name: "Boshqa", emoji: "📦", badge: "bg-slate-200 text-slate-700", color: "#64748b" },
];

const FALLBACK: CategoryMeta = CATEGORIES[CATEGORIES.length - 1];

export function categoryMeta(name: string): CategoryMeta {
    return CATEGORIES.find((c) => c.name === name) ?? { ...FALLBACK, name };
}

export const SORT_OPTIONS = [
    { value: "", label: "Standart" },
    { value: "date-desc", label: "Sana: yangi → eski" },
    { value: "date-asc", label: "Sana: eski → yangi" },
    { value: "amount-desc", label: "Summa: katta → kichik" },
    { value: "amount-asc", label: "Summa: kichik → katta" },
    { value: "description-asc", label: "Nomi: A → Z" },
    { value: "description-desc", label: "Nomi: Z → A" },
];

export function formatMoney(value: number): string {
    const rounded = Math.round(value);
    const sign = rounded < 0 ? "-" : "";
    const digits = Math.abs(rounded)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return `${sign}${digits} so'm`;
}

const MONTHS = [
    "yanvar", "fevral", "mart", "aprel", "may", "iyun",
    "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];

export function formatDate(iso: string): string {
    const [y, m, d] = iso.split("-").map(Number);
    if (!y || !m || !d) return iso;
    return `${d}-${MONTHS[m - 1]}, ${y}`;
}

export function todayISO(): string {
    const now = new Date();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${m}-${d}`;
}

/** API 5 tadan sahifalaydi — statistikalar uchun barcha sahifalarni yig'amiz. */
export async function fetchAllExpenses(): Promise<Expense[]> {
    const first: ExpensesResponse = await fetch("/api/expenses?page=1", { cache: "no-store" }).then((r) => r.json());
    const rest = await Promise.all(
        Array.from({ length: Math.max(0, first.totalPages - 1) }, (_, i) =>
            fetch(`/api/expenses?page=${i + 2}`, { cache: "no-store" }).then((r) => r.json() as Promise<ExpensesResponse>),
        ),
    );
    return [first, ...rest].flatMap((r) => r.expenses);
}
