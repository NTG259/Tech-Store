import React from "react";
import SceneImage from "./SceneImage";
import hallowsImg from "../../../assets/home/map-hallows.jpg";
import "./magic.css";

/** Khung ảnh bản đồ toàn màn hình cho các trang thông báo (thành công, lỗi, 404) */
export default function MessageScene({ icon, eyebrow, title, children, actions }) {
    return (
        <main className="relative flex-1 min-h-[calc(100vh-72px)] overflow-hidden flex items-center justify-center px-6 py-24">
            <SceneImage src={hallowsImg} position="35% 40%" brightness={0.45} priority />
            <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(12,8,6,0.75), rgba(12,8,6,0.35) 100%)" }}
            />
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
