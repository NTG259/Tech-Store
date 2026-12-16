import React, { useRef } from "react";
import useParallax, { layerStyle } from "./useParallax";
import { NightSky, Candle, Fog } from "./SceneLayers";
import "./magic.css";

/** Banner trời đêm thấp dùng làm tiêu đề cho các trang phụ (giỏ hàng, đơn hàng, tài khoản, ...) */
export default function PageBanner({ eyebrow, title, highlight, subtitle }) {
    const ref = useRef(null);
    useParallax(ref);

    return (
        <section ref={ref} className="relative h-[220px] md:h-[250px] overflow-hidden">
            <div className="parallax-layer" style={layerStyle(0.5)}>
                <NightSky />
            </div>
            <div className="parallax-layer" style={layerStyle(0.25)}>
                <Candle style={{ top: "22%", right: "10%" }} delay={0.5} height={36} />
                <Candle style={{ top: "40%", left: "6%" }} delay={1.7} height={30} className="hidden md:block" />
            </div>
            <div className="parallax-layer" style={layerStyle(0.1)}>
                <Fog className="bottom-0 h-[45%]" opacity={0.3} />
            </div>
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
