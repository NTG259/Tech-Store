import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    Scroll,
    Film,
    ChevronDown,
    ArrowRight,
} from "lucide-react";

import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import useParallax, { layerStyle } from "../../layout/client/magic/useParallax";
import useReveal from "../../layout/client/magic/useReveal";
import HouseShowcase from "../../layout/client/magic/HouseShowcase";
import gryffindorPoster from "../../assets/home/poster-gryffindor.jpg";
import hufflepuffPoster from "../../assets/home/poster-hufflepuff.jpg";
import ravenclawPoster from "../../assets/home/poster-ravenclaw.jpg";
import slytherinPoster from "../../assets/home/poster-slytherin.jpg";
import wandsImg from "../../assets/home/cat-wands.jpg";
import robesImg from "../../assets/home/cat-robes.jpg";
import booksImg from "../../assets/home/cat-books.jpg";
import accessoriesImg from "../../assets/home/cat-accessories.jpg";
import platformHeroImg from "../../assets/home/platform-hero.jpg";
import dragonImg from "../../assets/home/dragon.jpg";
import mapHallowsImg from "../../assets/home/map-hallows.jpg";
import mapMaraudersImg from "../../assets/home/map-marauders.jpg";
import maraudersMapImg from "../../assets/home/product-marauders-map.jpg";
import deathlyHallowsImg from "../../assets/home/product-deathly-hallows.jpg";
import platformTicketImg from "../../assets/home/product-platform-ticket.jpg";
import felixFelicisImg from "../../assets/home/product-felix-felicis.jpg";
import { formatVND } from "../../utils/format";
import "../../layout/client/magic/magic.css";

// Landing page tĩnh: không gọi API, mọi nội dung khai báo tại đây.

const CATEGORIES = [
    {
        image: wandsImg,
        name: "Wands",
        description: "Yew, elder, phoenix-feather cores. Every wand chooses its owner.",
    },
    {
        image: robesImg,
        name: "Robes & house scarves",
        description: "Thick wool trimmed in house colours, warm enough for long nights up the tower.",
    },
    {
        image: booksImg,
        name: "Books & maps",
        description: "Spellbooks, textbooks and maps of secret passages.",
    },
    {
        image: accessoriesImg,
        name: "Accessories",
        description: "Pendants, pins, quills and other shiny curiosities.",
    },
];

// Poster, màu nền (trùng nền poster) và phẩm chất của bốn nhà
const HOUSES = [
    { key: "gryffindor", name: "Gryffindor", poster: gryffindorPoster, bg: "#520e0f", accent: "#e8b04a", traits: ["Bravery", "Daring", "Chivalry"] },
    { key: "hufflepuff", name: "Hufflepuff", poster: hufflepuffPoster, bg: "#000000", accent: "#e0a83a", traits: ["Dedication", "Patience", "Loyalty"] },
    { key: "ravenclaw", name: "Ravenclaw", poster: ravenclawPoster, bg: "#0b182b", accent: "#e8963a", traits: ["Intelligence", "Wit", "Knowledge"] },
    { key: "slytherin", name: "Slytherin", poster: slytherinPoster, bg: "#1a2c1e", accent: "#c9ccd1", traits: ["Cunning", "Ambition", "Resourcefulness"] },
];

// Sản phẩm nổi bật: ảnh cắt từ các ảnh chụp trong docs/img
const FEATURED = [
    { name: "Marauder's Map (replica)", type: "Books & maps", price: 390000, image: maraudersMapImg },
    { name: "Deathly Hallows Pendant", type: "Accessories", price: 320000, image: deathlyHallowsImg },
    { name: "Platform 9¾ Ticket", type: "Keepsakes", price: 120000, image: platformTicketImg },
    { name: "Felix Felicis (Liquid Luck)", type: "Potions", price: 280000, image: felixFelicisImg },
];

// Lớp phủ tối cho ảnh nền để chữ màu kem luôn đọc được
const VIGNETTE = "radial-gradient(ellipse 85% 75% at 50% 45%, transparent 30%, rgba(12,8,6,0.85) 100%)";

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
                <div className="parallax-layer" style={layerStyle(0.4)}>
                    <img
                        src={platformHeroImg}
                        alt=""
                        fetchPriority="high"
                        className="absolute inset-0 w-full h-full object-cover object-[55%_45%]"
                        style={{ filter: "brightness(0.5) saturate(0.9) contrast(1.05)" }}
                    />
                </div>
                {/* Ánh đèn ấm hắt từ bức tường gạch bên phải */}
                <div
                    className="parallax-layer"
                    style={{
                        ...layerStyle(0.3),
                        background: "radial-gradient(ellipse 45% 60% at 85% 60%, rgba(232,194,119,0.12), transparent 70%)",
                    }}
                />
                <div className="absolute inset-0 pointer-events-none" style={{ background: VIGNETTE }} />
                {/* Làm tối vùng giữa để khối chữ nổi trên các biển hiệu phía sau */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse 42% 48% at 50% 52%, rgba(12,8,6,0.6), transparent 75%)" }}
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[var(--ink)]/70 via-transparent to-[var(--ink)]" />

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
                    <p className="mt-7 max-w-xl text-lg md:text-xl text-[var(--cream)]/85 italic [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]">
                        Wands, robes, old books and curious objects for witches and wizards of every age.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4 pointer-events-auto">
                        <Link to="/products" className="btn-gold">
                            View all products <ArrowRight size={18} />
                        </Link>
                        <Link to="/movies" className="btn-ghost bg-[var(--ink)]/70 backdrop-blur-sm">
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

                    <div data-reveal>
                        <HouseShowcase houses={HOUSES} />
                    </div>
                </div>
            </section>

            {/* ---------- NHÓM HÀNG ---------- */}
            <section className="relative py-24 px-6 bg-[var(--ink-soft)] overflow-hidden">
                <img
                    src={mapHallowsImg}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)] via-[var(--ink-soft)]/40 to-[var(--ink)]" />
                <div className="relative max-w-[1170px] mx-auto">
                    <SectionHeading eyebrow="The shelves" title="Treasures waiting for you">
                        Four shelves, each holding its own kind of magic.
                    </SectionHeading>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {CATEGORIES.map((cat, index) => (
                            <Link
                                key={cat.name}
                                to="/products"
                                data-reveal
                                style={{ transitionDelay: `${index * 120}ms` }}
                                className="magic-focus group relative block aspect-[2/3] overflow-hidden border border-[var(--gold)]/25 bg-[var(--ink)] hover:border-[var(--gold)]/70 transition-colors"
                            >
                                <img
                                    src={cat.image}
                                    alt=""
                                    loading="lazy"
                                    className="absolute inset-0 w-full h-full object-cover transition duration-700 brightness-[0.8] group-hover:brightness-100 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/30 to-transparent" />
                                <span className="absolute inset-2 border border-[var(--gold)]/15 pointer-events-none" />
                                {/* Tên luôn hiện, mô tả trượt lên khi rê chuột */}
                                <div className="absolute inset-x-0 bottom-0 p-6">
                                    <h3 className="font-display text-2xl font-semibold text-[var(--cream)]">{cat.name}</h3>
                                    {/* Thu gọn chiều cao (grid 0fr → 1fr) nên tên luôn nằm sát đáy, mô tả dài ngắn đều được */}
                                    <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500">
                                        <p className="overflow-hidden pt-2 text-[var(--cream-muted)] leading-relaxed transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                                            {cat.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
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
                        {FEATURED.map((item, index) => (
                            <Link
                                key={item.name}
                                to="/products"
                                data-reveal
                                style={{ transitionDelay: `${index * 120}ms` }}
                                className="magic-focus group block"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden border border-[var(--gold)]/30 bg-[var(--ink-soft)]">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        loading="lazy"
                                        className="absolute inset-0 w-full h-full object-cover transition duration-700 brightness-[0.85] group-hover:brightness-100 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/70 via-transparent to-transparent" />
                                    <span className="absolute inset-3 border border-[var(--gold)]/25 pointer-events-none" />
                                </div>
                                <p className="mt-5 text-xs tracking-[0.25em] uppercase text-[var(--gold)]">{item.type}</p>
                                <h3 className="font-display text-2xl font-semibold text-[var(--cream)] mt-1 group-hover:text-[var(--gold-bright)] transition-colors">
                                    {item.name}
                                </h3>
                                <p className="mt-1 text-lg text-[var(--cream-muted)]">{formatPrice(item.price)}</p>
                            </Link>
                        ))}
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
                <div className="parallax-layer" style={{ ...layerStyle(0.25), top: "-25%", bottom: "-25%" }}>
                    <img
                        src={dragonImg}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-[60%_45%]"
                        style={{ filter: "brightness(0.9) saturate(0.85) contrast(1.05)" }}
                    />
                </div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[var(--ink)]/90 via-[var(--ink)]/45 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[var(--ink)] via-transparent via-25% to-[var(--ink-soft)]" />

                <div className="relative z-10 h-full max-w-[1170px] mx-auto flex items-center px-6">
                    <div className="text-center md:text-left max-w-xl mx-auto md:mx-0" data-reveal>
                        <Film className="mx-auto md:mx-0 mb-6 text-[var(--gold)]" size={40} strokeWidth={1.2} />
                        <p className="ornament justify-center md:justify-start text-xs tracking-[0.35em] uppercase mb-5">Down in the cellar</p>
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
                <img
                    src={mapMaraudersImg}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink-soft)] via-[var(--ink)]/35 to-[var(--ink)]" />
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
