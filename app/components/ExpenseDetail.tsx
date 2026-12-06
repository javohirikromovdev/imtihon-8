"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import CategoryBadge, { CategoryIcon } from "@/app/components/CategoryBadge";
import ConfirmDialog from "@/app/components/ConfirmDialog";
import { PencilIcon, TrashIcon } from "@/app/components/ExpenseList";
import { formatDate, formatMoney, type Expense } from "@/app/lib/ui";

export function useExpense(id: string) {
    const [expense, setExpense] = useState<Expense | null>(null);
    const [status, setStatus] = useState<"loading" | "ok" | "notfound" | "error">("loading");

    useEffect(() => {
        let cancelled = false;
        fetch(`/api/expenses/${id}`, { cache: "no-store" })
            .then(async (r) => {
                if (cancelled) return;
                if (r.status === 404) return setStatus("notfound");
                if (!r.ok) return setStatus("error");
                setExpense(await r.json());
                setStatus("ok");
            })
            .catch(() => !cancelled && setStatus("error"));
        return () => {
            cancelled = true;
        };
    }, [id]);

    return { expense, status };
}

export default function ExpenseDetail() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { expense, status } = useExpense(id);
    const [confirm, setConfirm] = useState(false);
    const [deleting, setDeleting] = useState(false);

    async function handleDelete() {
        setDeleting(true);
        await fetch(`/api/expenses/${id}`, { method: "DELETE" });
        router.push("/expenses");
        router.refresh();
    }

    if (status === "loading") return <DetailSkeleton />;
    if (status !== "ok" || !expense) return <NotFound />;

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <BackLink />

            <div className="card animate-fade-up overflow-hidden">
                <div className="relative bg-gradient-to-br from-slate-50 to-indigo-50/60 px-6 py-8 sm:px-8">
                    <div className="flex items-start gap-4">
                        <CategoryIcon name={expense.category} className="h-14 w-14 text-3xl" />
                        <div className="min-w-0 flex-1">
                            <CategoryBadge name={expense.category} />
                            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{expense.description}</h1>
                        </div>
                    </div>
                    <p className="mt-6 text-4xl font-bold tracking-tight tabular-nums text-slate-900">
                        {formatMoney(expense.amount)}
                    </p>
                </div>

                <dl className="grid divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <Info label="Sana" value={formatDate(expense.date)} />
                    <Info label="Kategoriya" value={expense.category} />
                    <Info label="ID" value={`#${expense.id}`} mono />
                </dl>

                <div className="flex flex-col-reverse gap-2 border-t border-slate-100 p-4 sm:flex-row sm:justify-end sm:p-5">
                    <button type="button" className="btn-ghost text-rose-600 hover:bg-rose-50" onClick={() => setConfirm(true)}>
                        <TrashIcon /> O&apos;chirish
                    </button>
                    <Link href={`/expenses/edit/${expense.id}`} className="btn-primary">
                        <PencilIcon /> Tahrirlash
                    </Link>
                </div>
            </div>

            <ConfirmDialog
                open={confirm}
                title="Xarajatni o'chirasizmi?"
                message={
                    <>
                        <b className="text-slate-800">{expense.description}</b> butunlay o&apos;chiriladi. Bu amalni qaytarib
                        bo&apos;lmaydi.
                    </>
                }
                busy={deleting}
                onConfirm={handleDelete}
                onCancel={() => setConfirm(false)}
            />
        </div>
    );
}

function Info({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
    return (
        <div className="px-6 py-4 sm:px-8">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt>
            <dd className={`mt-1 font-medium text-slate-800 ${mono ? "font-mono text-sm" : ""}`}>{value}</dd>
        </div>
    );
}

export function BackLink({ href = "/expenses", label = "Xarajatlarga qaytish" }: { href?: string; label?: string }) {
    return (
        <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">
            ← {label}
        </Link>
    );
}

export function DetailSkeleton() {
    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <div className="h-5 w-40 animate-pulse rounded bg-slate-200/70" />
            <div className="card h-80 animate-pulse" />
        </div>
    );
}

export function NotFound() {
    return (
        <div className="mx-auto max-w-md py-16 text-center">
            <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-3xl bg-slate-100 text-4xl">🤷</div>
            <h1 className="text-xl font-semibold text-slate-900">Xarajat topilmadi</h1>
            <p className="mt-1 text-sm text-slate-500">Bu yozuv o&apos;chirilgan yoki mavjud emas.</p>
            <Link href="/expenses" className="btn-primary mt-6">
                Xarajatlar ro&apos;yxati
            </Link>
        </div>
    );
}
