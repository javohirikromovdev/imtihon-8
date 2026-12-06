"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/", label: "Bosh sahifa" },
    { href: "/expenses", label: "Xarajatlar" },
];

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href) && pathname !== "/expenses/add";

    return (
        <NavShell>
            <nav className="flex items-center gap-1">
                {LINKS.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                            isActive(link.href)
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                    >
                        {link.label}
                    </Link>
                ))}
                <Link href="/expenses/add" className="btn-primary ml-2 px-3 py-2">
                    <span className="text-base leading-none">+</span>
                    <span className="hidden sm:inline">Yangi xarajat</span>
                </Link>
            </nav>
        </NavShell>
    );
}

export function NavShell({ children }: { children?: React.ReactNode }) {
    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-lg">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-lg text-white shadow-md shadow-indigo-500/20">
                        ₮
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-slate-900">
                        Hamyon<span className="text-indigo-600">.</span>
                    </span>
                </Link>
                {children}
            </div>
        </header>
    );
}
