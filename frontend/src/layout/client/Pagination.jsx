import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const baseButton =
    "magic-focus w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer disabled:cursor-default";

export default function Pagination({ current, total, onChange }) {
    return (
        <nav className="flex items-center justify-center gap-2 mt-16" aria-label="Pagination">
            <button
                type="button"
                onClick={() => onChange(Math.max(1, current - 1))}
                disabled={current === 1}
                className={`${baseButton} text-[var(--gold)] hover:bg-[var(--gold)]/10 disabled:opacity-30 disabled:hover:bg-transparent`}
                aria-label="Previous page"
            >
                <ChevronLeft size={18} />
            </button>

            {Array.from({ length: total }).map((_, i) => {
                const page = i + 1;
                const isActive = page === current;
                return (
                    <button
                        type="button"
                        key={page}
                        onClick={() => onChange(page)}
                        aria-current={isActive ? "page" : undefined}
                        className={`${baseButton} font-display text-lg ${
                            isActive
                                ? "bg-[var(--gold)] text-[#1a0f08] font-semibold shadow-[0_0_18px_rgba(232,194,119,0.45)]"
                                : "text-[var(--cream-muted)] border border-[var(--gold)]/20 hover:border-[var(--gold)]/60 hover:text-[var(--cream)]"
                        }`}
                    >
                        {page}
                    </button>
                );
            })}

            <button
                type="button"
                onClick={() => onChange(Math.min(total, current + 1))}
                disabled={current === total}
                className={`${baseButton} text-[var(--gold)] hover:bg-[var(--gold)]/10 disabled:opacity-30 disabled:hover:bg-transparent`}
                aria-label="Next page"
            >
                <ChevronRight size={18} />
            </button>
        </nav>
    );
}
