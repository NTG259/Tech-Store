import React from "react";
import SceneImage from "./SceneImage";
import greatHallImg from "../../../assets/scenes/great-hall.jpg";
import "./magic.css";

/** Khung chung cho trang đăng nhập / đăng ký: ảnh đại sảnh bên trái, form bên phải */
export default function AuthScene({ eyebrow, title, highlight, subtitle, quote, children }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-72px)]">
            {/* Ảnh đại sảnh (ẩn trên điện thoại) */}
            <div className="relative hidden lg:block overflow-hidden border-r border-[var(--gold)]/15" aria-hidden="true">
                <SceneImage src={greatHallImg} position="40% 40%" brightness={0.6} priority />
                <div className="absolute inset-0 bg-gradient-to-l from-[#0c0806]/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-[#0c0806]" />
                {quote && (
                    <p className="absolute bottom-12 left-12 right-12 font-display text-2xl italic text-[var(--cream)]/90 candle-glow">
                        {quote}
                    </p>
                )}
            </div>

            {/* Form */}
            <div className="flex items-center justify-center px-6 py-16">
                <div className="w-full max-w-[400px]">
                    {eyebrow && <p className="magic-label mb-4">{eyebrow}</p>}
                    <h1 className="font-display font-semibold text-5xl leading-tight text-[var(--cream)] candle-glow">
                        {title} {highlight && <span className="italic text-[var(--gold-bright)]">{highlight}</span>}
                    </h1>
                    {subtitle && <p className="mt-3 text-lg text-[var(--cream-muted)] italic">{subtitle}</p>}
                    <div className="mt-10">{children}</div>
                </div>
            </div>
        </div>
    );
}
