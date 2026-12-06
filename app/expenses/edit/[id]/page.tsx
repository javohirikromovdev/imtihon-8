import { Suspense } from "react";
import { EditExpense } from "@/app/components/ExpenseEditor";
import { DetailSkeleton } from "@/app/components/ExpenseDetail";

export default function EditExpensePage() {
    return (
        <Suspense fallback={<DetailSkeleton />}>
            <EditExpense />
        </Suspense>
    );
}
