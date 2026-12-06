"use client";

import { useParams, useRouter } from "next/navigation";
import ExpenseForm, { type ExpenseFormValues } from "@/app/components/ExpenseForm";
import { BackLink, DetailSkeleton, NotFound, useExpense } from "@/app/components/ExpenseDetail";

function FormCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
    return (
        <div className="card animate-fade-up p-6 sm:p-8">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            <div className="mt-8">{children}</div>
        </div>
    );
}

export function AddExpense() {
    const router = useRouter();

    async function handleSubmit(values: ExpenseFormValues) {
        const res = await fetch("/api/expenses", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("failed");
        const { expense } = await res.json();
        router.push(`/expenses/${expense.id}`);
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <BackLink />
            <FormCard title="Yangi xarajat" subtitle="Xarajat ma'lumotlarini kiriting">
                <ExpenseForm mode="create" cancelHref="/expenses" onSubmit={handleSubmit} />
            </FormCard>
        </div>
    );
}

export function EditExpense() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { expense, status } = useExpense(id);

    async function handleSubmit(values: ExpenseFormValues) {
        const res = await fetch(`/api/expenses/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                description: values.description,
                amount: values.amount,
                category: values.category,
            }),
        });
        if (!res.ok) throw new Error("failed");
        router.push(`/expenses/${id}`);
    }

    if (status === "loading") return <DetailSkeleton />;
    if (status !== "ok" || !expense) return <NotFound />;

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <BackLink href={`/expenses/${id}`} label="Orqaga" />
            <FormCard title="Xarajatni tahrirlash" subtitle={expense.description}>
                <ExpenseForm mode="edit" initial={expense} cancelHref={`/expenses/${id}`} onSubmit={handleSubmit} />
            </FormCard>
        </div>
    );
}
