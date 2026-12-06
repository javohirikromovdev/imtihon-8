"use client";

import { useEffect } from "react";

interface Props {
    open: boolean;
    title: string;
    message: React.ReactNode;
    confirmLabel?: string;
    busy?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({
    open,
    title,
    message,
    confirmLabel = "O'chirish",
    busy,
    onConfirm,
    onCancel,
}: Props) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onCancel} />
            <div className="card animate-fade-up relative w-full max-w-sm p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-rose-100 text-2xl">🗑️</div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <div className="mt-1.5 text-sm text-slate-600">{message}</div>
                <div className="mt-6 flex justify-end gap-2">
                    <button type="button" className="btn-ghost" onClick={onCancel} disabled={busy}>
                        Bekor qilish
                    </button>
                    <button type="button" className="btn-danger" onClick={onConfirm} disabled={busy}>
                        {busy ? "O'chirilmoqda…" : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
