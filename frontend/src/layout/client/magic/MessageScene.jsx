import React from "react";
import { NightSky, Moon, Fog, Candle, Owl } from "./SceneLayers";
import "./magic.css";

/** Khung cảnh đêm toàn màn hình cho các trang thông báo (thành công, lỗi, 404) */
export default function MessageScene({ icon, eyebrow, title, children, actions, withOwl = false }) {
    return (
        <main className="relative flex-1 min-h-[calc(100vh-72px)] overflow-hidden flex items-center justify-center px-6 py-24">
            <NightSky />
            <Moon className="w-24 h-24 md:w-32 md:h-32 top-[10%] right-[12%]" />
            {withOwl && <Owl className="top-[20%] left-0" />}
            <Candle style={{ top: "24%", left: "12%" }} delay={0.4} />
            <Candle style={{ top: "56%", right: "16%" }} delay={1.5} height={40} className="hidden md:block" />
            <Fog className="bottom-0 h-[35%]" opacity={0.4} />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0c0806]" />

            <div className="relative z-10 max-w-2xl text-center flex flex-col items-center">
                {icon && <div className="mb-8">{icon}</div>}
                {eyebrow && <p className="ornament justify-center text-xs tracking-[0.35em] uppercase mb-5">{eyebrow}</p>}
                <h1 className="font-display font-semibold text-5xl md:text-6xl leading-tight text-[var(--cream)] candle-glow">{title}</h1>
                <div className="mt-6 text-lg text-[var(--cream-muted)] italic">{children}</div>
                {actions && <div className="mt-10 flex flex-wrap justify-center gap-4">{actions}</div>}
            </div>
        </main>
    );
}
