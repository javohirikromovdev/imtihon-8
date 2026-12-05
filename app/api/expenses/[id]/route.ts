import { expenses } from "@/app/data/expenses";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;

    const expense = expenses.find((e) => e.id === Number(id));

    if (!expense) {
        return Response.json({ message: "Xarajat topilmadi" }, { status: 404 });
    }


    return Response.json(expense);
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;

    const body = await request.json();

    const expense = expenses.find((e) => e.id === Number(id));

    if (!expense) {
        return Response.json({
            message: "Xarajat topilmadi!",
        });
    }

    expense.description = body.description;
    expense.amount = body.amount;
    expense.category = body.category;

    return Response.json({
        message: "Xarajat yangilandi!",
        expense,
    });
}

export async function DELETE(
    request: Request,
    {
        params,
    }: {
        params: Promise<{ id: string }>;
    },
) {
    const { id } = await params;
    const index = expenses.findIndex((expense) => expense.id === Number(id));
    if (index === -1) {
        return Response.json({
            message: "Xarajat topilmadi",
        });
    }
    expenses.splice(index, 1);
    return Response.json({
        message: "Xarajat o'chirildi",
    });
}
