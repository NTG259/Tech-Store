import React, { useRef } from "react";
import useParallax from "./useParallax";
import SceneImage from "./SceneImage";
import maraudersImg from "../../../assets/home/map-marauders.jpg";
import "./magic.css";

/** Banner ảnh bản đồ thấp dùng làm tiêu đề cho các trang phụ (giỏ hàng, đơn hàng, tài khoản, ...) */
export default function PageBanner({ eyebrow, title, highlight, subtitle }) {
    const ref = useRef(null);
    useParallax(ref);

    return (
        <section ref={ref} className="relative h-[220px] md:h-[250px] overflow-hidden">
            <SceneImage src={maraudersImg} speed={0.4} position="50% 45%" brightness={0.45} priority />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0806]/85 via-[#0c0806]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#0c0806]" />

            <div className="relative z-10 h-full max-w-[1170px] mx-auto px-6 flex flex-col justify-center">
                {eyebrow && <p className="magic-label mb-3">{eyebrow}</p>}
                <h1 className="font-display font-semibold text-4xl md:text-5xl text-[var(--cream)] candle-glow">
                    {title} {highlight && <span className="italic text-[var(--gold-bright)]">{highlight}</span>}
                </h1>
                {subtitle && <p className="mt-3 text-lg text-[var(--cream-muted)] italic">{subtitle}</p>}
            </div>
        </section>
    );
}
