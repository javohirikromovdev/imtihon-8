import { Suspense } from "react";
import ExpensesBrowser from "@/app/components/ExpensesBrowser";
import { ExpenseListSkeleton } from "@/app/components/ExpenseList";

export default function ExpensesPage() {
    return (
        <Suspense
            fallback={
                <div className="space-y-6">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Xarajatlar</h1>
                    <div className="card h-40 animate-pulse" />
                    <div className="card overflow-hidden">
                        <ExpenseListSkeleton />
                    </div>
                </div>
            }
        >
            <ExpensesBrowser />
        </Suspense>
    );
}
