import { Suspense } from "react";
import ExpenseDetail, { DetailSkeleton } from "@/app/components/ExpenseDetail";

export default function ExpenseDetailPage() {
    return (
        <Suspense fallback={<DetailSkeleton />}>
            <ExpenseDetail />
        </Suspense>
    );
}
