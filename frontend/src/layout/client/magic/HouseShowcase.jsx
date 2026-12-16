import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Bốn panel poster nhà xếp dọc cạnh nhau. Desktop: rê chuột (hoặc tab tới) panel nào thì panel đó nở rộng,
 * hiện phẩm chất của nhà và nút vào cửa hàng; các panel khác co lại và tối đi.
 * Mobile: lưới 2x2, mọi panel hiện đầy đủ.
 * houses: [{ key, name, poster, bg, accent, traits: [] }]
 */
export default function HouseShowcase({ houses }) {
    const [active, setActive] = useState(0);

    return (
        <div className="grid grid-cols-2 gap-3 md:flex md:h-[580px] md:gap-2">
            {houses.map((house, index) => {
                const isActive = index === active;
                return (
                    <Link
                        key={house.key}
                        to="/products"
                        onMouseEnter={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        aria-label={`${house.name}: ${house.traits.join(", ")}. Browse the shop`}
                        className="magic-focus group relative overflow-hidden border border-[var(--gold)]/20 aspect-[3/4] md:aspect-auto md:min-w-0 transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:border-[var(--gold)]/50"
                        style={{ background: house.bg, flexGrow: isActive ? 3.2 : 1, flexBasis: 0 }}
                    >
                        {/* Poster: luôn nằm giữa, chừa chỗ phía dưới cho chữ khi panel mở */}
                        <div
                            className={`absolute inset-x-0 top-0 flex items-center justify-center p-4 md:p-6 transition-all duration-700 ${
                                isActive ? "bottom-0 md:bottom-[96px]" : "bottom-0"
                            }`}
                        >
                            <img
                                src={house.poster}
                                alt={`${house.name} house crest`}
                                loading="lazy"
                                className={`max-h-full max-w-full object-contain transition duration-700 ${
                                    isActive ? "md:brightness-100" : "md:brightness-[0.45] md:saturate-[0.7]"
                                }`}
                            />
                        </div>

                        {/* Vân vải và viền tối để poster trông như cờ in treo trong sảnh */}
                        <div
                            className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-40"
                            style={{
                                background:
                                    "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 1px, transparent 1px 3px), radial-gradient(ellipse 80% 70% at 50% 45%, transparent 55%, rgba(0,0,0,0.9) 100%)",
                            }}
                        />

                        {/* Phẩm chất và nút, chỉ hiện ở panel đang mở (desktop) */}
                        <div
                            className={`hidden md:flex absolute inset-x-0 bottom-0 h-[96px] flex-col items-center justify-center gap-3 px-6 text-center transition-all duration-500 ${
                                isActive ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-4 pointer-events-none"
                            }`}
                        >
                            <p className="text-xs tracking-[0.35em] uppercase whitespace-nowrap" style={{ color: house.accent }}>
                                {house.traits.join(" · ")}
                            </p>
                            <span className="inline-flex items-center gap-2 font-display text-lg text-[var(--cream)] group-hover:text-[var(--gold-bright)] transition-colors whitespace-nowrap">
                                Browse the shop <ArrowRight size={16} />
                            </span>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
