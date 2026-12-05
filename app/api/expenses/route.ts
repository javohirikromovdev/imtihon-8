import { expenses, Expense } from "@/app/data/expenses";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const minAmount = Number(searchParams.get("minAmount")) || 0;
    const maxAmount = Number(searchParams.get("maxAmount")) || Infinity;
    const sort = searchParams.get("sort") || "";
    const page = Number(searchParams.get("page")) || 1;
    const limit = 5;

    const filtered = expenses.filter((expense) => {
        const matchDescription = expense.description
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "" || expense.category === category;

        const matchesAmount =
            expense.amount >= minAmount && expense.amount <= maxAmount;

        return matchDescription && matchesAmount && matchesCategory;
    });

    if (sort === "amount-asc") {
        filtered.sort((a, b) => a.amount - b.amount);
    }
    if (sort === "amount-desc") {
        filtered.sort((a, b) => b.amount - a.amount);
    }
    if (sort === "description-asc") {
        filtered.sort((a, b) => a.description.localeCompare(b.description));
    }
    if (sort === "description-desc") {
        filtered.sort((a, b) => b.description.localeCompare(a.description));
    }
    if (sort === "date-desc") {
        filtered.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
    }
    if (sort === "date-asc") {
        filtered.sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedExpenses = filtered.slice(start, end);

    const totalPages = Math.ceil(filtered.length / limit);

    return Response.json({
        expenses: paginatedExpenses,
        total: filtered.length,
        totalPages,
        page,
    });
}

export async function POST(request: Request) {
    const body = await request.json();

    const newExpense: Expense = {
        id: Date.now(),
        description: body.description,
        amount: Number(body.amount),
        category: body.category,
        date: body.date || new Date().toISOString().split("T")[0],
    };

    expenses.push(newExpense);

    return Response.json({
        message: "Xarajat yaratildi",
        expense: newExpense,
    });
}