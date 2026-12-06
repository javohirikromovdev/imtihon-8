"use client";

import Link from "next/link";
import { CategoryIcon } from "@/app/components/CategoryBadge";
import { formatDate, formatMoney, type Expense } from "@/app/lib/ui";

interface Props {
    expenses: Expense[];
    loading?: boolean;
    onDelete?: (expense: Expense) => void;
    emptyText?: string;
    skeletonRows?: number;
}

export default function ExpenseList({
    expenses,
    loading,
    onDelete,
    emptyText = "Hech qanday xarajat topilmadi",
    skeletonRows = 5,
}: Props) {
    if (loading) return <ExpenseListSkeleton rows={skeletonRows} />;

    if (expenses.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-slate-100 text-3xl">🔍</div>
                <p className="font-medium text-slate-800">{emptyText}</p>
                <p className="mt-1 text-sm text-slate-500">Filtrlarni o&apos;zgartirib ko&apos;ring yoki yangi xarajat qo&apos;shing.</p>
            </div>
        );
    }

    return (
        <ul className="divide-y divide-slate-100">
            {expenses.map((expense, i) => (
                <li
                    key={expense.id}
                    className="animate-fade-up group relative flex items-center gap-4 px-4 py-3.5 transition hover:bg-slate-50/80 sm:px-5"
                    style={{ animationDelay: `${i * 40}ms` }}
                >
                    <CategoryIcon name={expense.category} />
                    <div className="min-w-0 flex-1">
                        <Link
                            href={`/expenses/${expense.id}`}
                            className="block truncate font-medium text-slate-900 after:absolute after:inset-0 hover:text-indigo-600"
                        >
                            {expense.description}
                        </Link>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                            {expense.category} · {formatDate(expense.date)}
                        </p>
                    </div>
                    <div className="text-right font-semibold tabular-nums text-slate-900">
                        −{formatMoney(expense.amount)}
                    </div>
                    {onDelete && (
                        <div className="relative z-10 flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
                            <Link
                                href={`/expenses/edit/${expense.id}`}
                                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                title="Tahrirlash"
                                aria-label="Tahrirlash"
                            >
                                <PencilIcon />
                            </Link>
                            <button
                                type="button"
                                onClick={() => onDelete(expense)}
                                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                                title="O'chirish"
                                aria-label="O'chirish"
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}

export function ExpenseListSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <ul className="divide-y divide-slate-100">
            {Array.from({ length: rows }, (_, i) => (
                <li key={i} className="flex animate-pulse items-center gap-4 px-4 py-3.5 sm:px-5">
                    <div className="h-11 w-11 rounded-xl bg-slate-100" />
                    <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-1/3 rounded bg-slate-100" />
                        <div className="h-3 w-1/4 rounded bg-slate-100" />
                    </div>
                    <div className="h-4 w-24 rounded bg-slate-100" />
                </li>
            ))}
        </ul>
    );
}

export function PencilIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
    );
}

export function TrashIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
        </svg>
    );
}
