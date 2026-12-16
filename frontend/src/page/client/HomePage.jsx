import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    WandSparkles,
    Shirt,
    BookOpen,
    Map as MapIcon,
    Gem,
    Feather,
    Scroll,
    Film,
    ChevronDown,
    ArrowRight,
} from "lucide-react";

import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import useParallax, { layerStyle } from "../../layout/client/magic/useParallax";
import useReveal from "../../layout/client/magic/useReveal";
import {
    NightSky,
    Moon,
    FarHills,
    Castle,
    Fog,
    Candle,
    Owl,
    Foreground,
    Sparks,
} from "../../layout/client/magic/SceneLayers";
import HouseBanner from "../../layout/client/magic/HouseBanner";
import { formatVND } from "../../utils/format";
import "../../layout/client/magic/magic.css";

// Landing page tĩnh: không gọi API, mọi nội dung khai báo tại đây.

const CATEGORIES = [
    {
        icon: WandSparkles,
        name: "Wands",
        description: "Yew, elder, phoenix-feather cores. Every wand chooses its owner.",
    },
    {
        icon: Shirt,
        name: "Robes & house scarves",
        description: "Thick wool trimmed in house colours, warm enough for long nights up the tower.",
    },
    {
        icon: BookOpen,
        name: "Books & maps",
        description: "Spellbooks, textbooks and maps of secret passages.",
    },
    {
        icon: Gem,
        name: "Accessories",
        description: "Pendants, pins, quills and other shiny curiosities.",
    },
];

// Màu và chữ cái đầu của bốn nhà, cờ tự vẽ (không dùng huy hiệu chính thức)
const HOUSES = [
    { key: "gryffindor", name: "Gryffindor", initial: "G", animal: "Lion", trait: "Bravery", main: "#8e1b17", dark: "#4a0b09", accent: "#e8b54a", textColor: "#f6dfa4" },
    { key: "slytherin", name: "Slytherin", initial: "S", animal: "Serpent", trait: "Ambition", main: "#1f5236", dark: "#0b2416", accent: "#c9ccd1", textColor: "#e3e6ea" },
    { key: "ravenclaw", name: "Ravenclaw", initial: "R", animal: "Eagle", trait: "Wisdom", main: "#1d2f63", dark: "#0b1430", accent: "#c08a4a", textColor: "#ecd3ae" },
    { key: "hufflepuff", name: "Hufflepuff", initial: "H", animal: "Badger", trait: "Loyalty", main: "#e2b33c", dark: "#9a7419", accent: "#2a221c", textColor: "#2a221c" },
];

const FEATURED = [
    { name: "The Elder Wand", type: "Wands", price: 890000, icon: WandSparkles, tint: "#3a2a1a" },
    { name: "Gryffindor House Scarf", type: "House scarves", price: 450000, icon: Shirt, tint: "#4a1712" },
    { name: "Marauder's Map (replica)", type: "Books & maps", price: 390000, icon: MapIcon, tint: "#3b2e18" },
    { name: "Quill & Inkwell Set", type: "Accessories", price: 260000, icon: Feather, tint: "#1d2430" },
];

const formatPrice = (value) => formatVND(value);

function SectionHeading({ eyebrow, title, children }) {
    return (
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal>
            <p className="ornament justify-center text-xs tracking-[0.35em] uppercase mb-5">{eyebrow}</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[var(--cream)] candle-glow">{title}</h2>
            {children && <p className="mt-5 text-lg text-[var(--cream-muted)] italic">{children}</p>}
        </div>
    );
}

export default function ECommerceHomePage() {
    const pageRef = useRef(null);
    const heroRef = useRef(null);
    const cinemaRef = useRef(null);
    const housesRef = useRef(null);

    useParallax(heroRef);
    useParallax(cinemaRef);
    useParallax(housesRef);
    useReveal(pageRef);

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    return (
        <div ref={pageRef} className="magic-page min-h-screen">
            <Header />

            {/* ---------- HERO PARALLAX ---------- */}
            <section ref={heroRef} className="relative h-[calc(100svh-72px)] min-h-[600px] overflow-hidden">
                <div className="parallax-layer" style={layerStyle(0.85)}>
                    <NightSky />
                </div>
                <div className="parallax-layer" style={layerStyle(0.75)}>
                    <Moon className="w-28 h-28 md:w-40 md:h-40 top-[12%] right-[14%]" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.7)}>
                    <Owl className="top-[22%] left-0" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.6)}>
                    <FarHills />
                </div>
                <div className="parallax-layer" style={layerStyle(0.45)}>
                    <Castle />
                </div>
                <div className="parallax-layer" style={layerStyle(0.35)}>
                    <Fog className="bottom-[14%] h-[30%]" opacity={0.45} />
                </div>
                <div className="parallax-layer" style={layerStyle(0.2)}>
                    <Candle style={{ top: "18%", left: "9%" }} delay={0} />
                    <Candle style={{ top: "30%", left: "22%" }} delay={1.2} height={42} />
                    <Candle style={{ top: "12%", left: "38%" }} delay={2.4} height={36} className="hidden md:block" />
                    <Candle style={{ top: "24%", left: "63%" }} delay={0.7} height={40} className="hidden md:block" />
                    <Candle style={{ top: "40%", left: "80%" }} delay={1.9} height={58} />
                    <Candle style={{ top: "9%", left: "88%" }} delay={3.1} height={34} className="hidden lg:block" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.1)}>
                    <Fog className="bottom-0 h-[22%]" slow opacity={0.35} />
                </div>
                <div className="parallax-layer" style={layerStyle(-0.15)}>
                    <Foreground />
                </div>

                {/* Tiêu đề */}
                <div
                    className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pb-[12vh]"
                    style={{
                        ...layerStyle(0.4),
                        opacity: "max(0, calc(1 - var(--scroll, 0) / 520))",
                    }}
                >
                    <p className="ornament text-xs md:text-sm tracking-[0.4em] uppercase mb-6">Open when the moon rises</p>
                    <h1 className="font-display font-semibold leading-[0.95] text-[var(--cream)] candle-glow text-[clamp(3rem,9vw,7rem)]">
                        Crooked Lane
                        <span className="block italic text-[var(--gold-bright)]">Magic Shop</span>
                    </h1>
                    <p className="mt-7 max-w-xl text-lg md:text-xl text-[var(--cream-muted)] italic">
                        Wands, robes, old books and curious objects for witches and wizards of every age.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4 pointer-events-auto">
                        <Link to="/products" className="btn-gold">
                            View all products <ArrowRight size={18} />
                        </Link>
                        <Link to="/movies" className="btn-ghost">
                            <Film size={18} /> Enter the Picture House
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-[var(--gold)] scroll-cue" aria-hidden="true">
                    <ChevronDown size={28} />
                </div>
            </section>

            {/* ---------- LỜI CHÀO ---------- */}
            <section className="relative py-28 px-6 overflow-hidden">
                <Sparks />
                <div className="relative max-w-3xl mx-auto text-center" data-reveal>
                    <Scroll className="mx-auto mb-8 text-[var(--gold)]" size={36} strokeWidth={1.2} />
                    <p className="font-display text-2xl md:text-4xl leading-snug text-[var(--cream)] italic">
                        “Walk past the third brick wall and turn left under the lantern. That old wooden door only
                        opens for those who still believe in magic.”
                    </p>
                    <p className="mt-8 text-sm tracking-[0.3em] uppercase text-[var(--gold)]">The shopkeeper</p>
                </div>
            </section>

            {/* ---------- BỐN NHÀ ---------- */}
            <section ref={housesRef} className="relative pt-8 pb-28 px-6 overflow-hidden">
                <div
                    className="parallax-layer"
                    style={{
                        ...layerStyle(0.15),
                        background: "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(232,194,119,0.08), transparent 70%)",
                    }}
                />
                <div className="relative max-w-[1170px] mx-auto">
                    <SectionHeading eyebrow="The Great Hall" title="Four houses, one shop">
                        Whichever house the hat picks for you, our shelves hold scarves, robes and pins in your colours.
                    </SectionHeading>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14 max-w-[1000px] mx-auto">
                        {HOUSES.map((house, index) => (
                            <Link
                                key={house.key}
                                to="/products"
                                data-reveal
                                style={{ transitionDelay: `${index * 140}ms` }}
                                className="magic-focus group block"
                                aria-label={`Shop ${house.name} items`}
                            >
                                <div
                                    className={`transition-transform duration-500 group-hover:-translate-y-2 ${index % 2 === 1 ? "mt-7" : ""}`}
                                >
                                    <HouseBanner house={house} delay={index * 0.7} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- NHÓM HÀNG ---------- */}
            <section className="relative py-24 px-6 bg-[var(--ink-soft)]">
                <div className="max-w-[1170px] mx-auto">
                    <SectionHeading eyebrow="The shelves" title="Treasures waiting for you">
                        Four shelves, each holding its own kind of magic.
                    </SectionHeading>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {CATEGORIES.map((cat, index) => {
                            const Icon = cat.icon;
                            return (
                                <Link
                                    key={cat.name}
                                    to="/products"
                                    data-reveal
                                    style={{ transitionDelay: `${index * 120}ms` }}
                                    className="magic-focus group relative p-8 border border-[var(--gold)]/25 bg-[var(--ink)] hover:border-[var(--gold)]/70 transition-colors"
                                >
                                    <span className="absolute inset-2 border border-[var(--gold)]/10 pointer-events-none" />
                                    <Icon
                                        size={40}
                                        strokeWidth={1.2}
                                        className="text-[var(--gold)] mb-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]"
                                    />
                                    <h3 className="font-display text-2xl font-semibold text-[var(--cream)] mb-3">{cat.name}</h3>
                                    <p className="text-[var(--cream-muted)] leading-relaxed">{cat.description}</p>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ---------- SẢN PHẨM NỔI BẬT ---------- */}
            <section className="relative py-24 px-6">
                <div className="max-w-[1170px] mx-auto">
                    <SectionHeading eyebrow="Most wanted" title="In the display cabinet">
                        The pieces our visitors ask about most this season.
                    </SectionHeading>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {FEATURED.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to="/products"
                                    data-reveal
                                    style={{ transitionDelay: `${index * 120}ms` }}
                                    className="magic-focus group block"
                                >
                                    <div
                                        className="relative aspect-[4/5] overflow-hidden border border-[var(--gold)]/30 flex items-center justify-center"
                                        style={{ background: `radial-gradient(circle at 50% 40%, ${item.tint} 0%, #0c0806 75%)` }}
                                    >
                                        <span className="absolute inset-3 border border-[var(--gold)]/20" />
                                        <div
                                            className="absolute w-40 h-40 rounded-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                                            style={{ background: "radial-gradient(circle, rgba(232,194,119,0.25), transparent 70%)" }}
                                        />
                                        <Icon
                                            size={84}
                                            strokeWidth={0.9}
                                            className="relative text-[var(--gold-bright)] transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <p className="mt-5 text-xs tracking-[0.25em] uppercase text-[var(--gold)]">{item.type}</p>
                                    <h3 className="font-display text-2xl font-semibold text-[var(--cream)] mt-1 group-hover:text-[var(--gold-bright)] transition-colors">
                                        {item.name}
                                    </h3>
                                    <p className="mt-1 text-lg text-[var(--cream-muted)]">{formatPrice(item.price)}</p>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-16 flex justify-center" data-reveal>
                        <Link to="/products" className="btn-gold">
                            View all products <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ---------- RẠP CHIẾU BÓNG ---------- */}
            <section ref={cinemaRef} className="relative h-[85vh] min-h-[520px] overflow-hidden">
                <div className="parallax-layer" style={{ ...layerStyle(0.35), top: "-30%", bottom: "-30%" }}>
                    <NightSky />
                </div>
                <div className="parallax-layer" style={layerStyle(0.25)}>
                    <Moon className="w-24 h-24 md:w-32 md:h-32 top-[30%] left-[12%]" />
                </div>
                {/* Chùm sáng máy chiếu */}
                <div
                    className="parallax-layer"
                    style={{
                        ...layerStyle(0.12),
                        background:
                            "conic-gradient(from 160deg at 85% 0%, transparent 0deg, rgba(232,194,119,0.16) 14deg, rgba(232,194,119,0.05) 30deg, transparent 42deg)",
                    }}
                />
                <div className="parallax-layer" style={layerStyle(0.05)}>
                    <Fog className="bottom-0 h-[35%]" opacity={0.4} />
                </div>

                <div className="relative z-10 h-full flex items-center justify-center px-6">
                    <div className="text-center max-w-2xl" data-reveal>
                        <Film className="mx-auto mb-6 text-[var(--gold)]" size={40} strokeWidth={1.2} />
                        <p className="ornament justify-center text-xs tracking-[0.35em] uppercase mb-5">Down in the cellar</p>
                        <h2 className="font-display text-5xl md:text-6xl font-semibold text-[var(--cream)] candle-glow">
                            The Picture House
                        </h2>
                        <p className="mt-6 text-lg text-[var(--cream-muted)] italic">
                            Pull up a chair and dim the candles. Rewatch the trailers for all eight films before you pick your treasure.
                        </p>
                        <Link to="/movies" className="btn-ghost mt-10">
                            <Film size={18} /> Watch trailers
                        </Link>
                    </div>
                </div>
            </section>

            {/* ---------- KẾT ---------- */}
            <section className="relative py-28 px-6 bg-[var(--ink-soft)] overflow-hidden">
                <Sparks />
                <div className="relative max-w-2xl mx-auto text-center" data-reveal>
                    <h2 className="font-display text-4xl md:text-5xl font-semibold text-[var(--cream)] candle-glow">
                        A whole storeroom of magic awaits
                    </h2>
                    <p className="mt-5 text-lg text-[var(--cream-muted)] italic">
                        Wands, robes, old books, maps. Browse every shelf and find the one meant for you.
                    </p>
                    <Link to="/products" className="btn-gold mt-10">
                        View all products <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
}
