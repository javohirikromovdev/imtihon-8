import { categoryMeta } from "@/app/lib/ui";

export default function CategoryBadge({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
    const meta = categoryMeta(name);
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full font-medium ${meta.badge} ${
                size === "md" ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs"
            }`}
        >
            <span aria-hidden>{meta.emoji}</span>
            {meta.name}
        </span>
    );
}

export function CategoryIcon({ name, className = "h-11 w-11 text-xl" }: { name: string; className?: string }) {
    const meta = categoryMeta(name);
    return (
        <span
            aria-hidden
            className={`grid shrink-0 place-items-center rounded-xl ${className}`}
            style={{ backgroundColor: `${meta.color}1f` }}
        >
            {meta.emoji}
        </span>
    );
}
