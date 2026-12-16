import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    Gem,
    DoorClosed,
    Hourglass,
    Trophy,
    Bird,
    BookOpen,
    KeyRound,
    Swords,
    Play,
    X,
    ExternalLink,
    ArrowRight,
    Film,
} from "lucide-react";

import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import useParallax, { layerStyle } from "../../layout/client/magic/useParallax";
import useReveal from "../../layout/client/magic/useReveal";
import { NightSky, Moon, Fog, Candle } from "../../layout/client/magic/SceneLayers";
import "../../layout/client/magic/magic.css";
import movies from "../../data/movies";

const MOTIFS = { Gem, DoorClosed, Hourglass, Trophy, Bird, BookOpen, KeyRound, Swords };

/** Poster tự thiết kế, không dùng poster chính thức */
function MoviePoster({ movie, index, onPlay }) {
    const Motif = MOTIFS[movie.motif] ?? Film;
    return (
        <button
            type="button"
            onClick={() => onPlay(movie)}
            data-reveal
            style={{ transitionDelay: `${(index % 4) * 110}ms` }}
            className="magic-focus group text-left cursor-pointer"
            aria-label={`Xem trailer ${movie.titleVi}`}
        >
            <div
                className="relative aspect-[2/3] overflow-hidden border border-[var(--gold)]/35 transition-transform duration-500 group-hover:-translate-y-2"
                style={{ background: `linear-gradient(170deg, ${movie.tint[0]} 0%, ${movie.tint[1]} 85%)` }}
            >
                <span className="absolute inset-3 border border-[var(--gold)]/25" />
                <span
                    className="absolute -right-4 -bottom-10 font-display font-bold leading-none text-[10rem] text-[var(--gold)]/10 select-none"
                    aria-hidden="true"
                >
                    {movie.part}
                </span>

                <div className="relative h-full flex flex-col items-center justify-between p-7 text-center">
                    <p className="text-[11px] tracking-[0.35em] uppercase text-[var(--gold)]">Phần {movie.part}</p>
                    <Motif size={64} strokeWidth={0.9} className="text-[var(--gold-bright)]/90" aria-hidden="true" />
                    <div>
                        <h3 className="font-display text-xl lg:text-2xl font-semibold leading-tight text-[var(--cream)]">
                            {movie.titleVi}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--cream-muted)]">{movie.year}</p>
                    </div>
                </div>

                {/* Lớp phủ khi hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                    <span className="w-16 h-16 rounded-full border border-[var(--gold-bright)] flex items-center justify-center text-[var(--gold-bright)] shadow-[0_0_30px_rgba(232,194,119,0.45)]">
                        <Play size={26} className="ml-1" fill="currentColor" />
                    </span>
                </div>
            </div>
            <p className="mt-4 text-[var(--cream-muted)] leading-relaxed text-[15px]">{movie.summary}</p>
        </button>
    );
}

/** Trình phát trailer YouTube dạng modal */
function TrailerModal({ movie, onClose }) {
    const closeRef = useRef(null);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-10 bg-black/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Trailer ${movie.titleVi}`}
            onClick={onClose}
        >
            <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                        <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
                            Phần {movie.part} · {movie.year}
                        </p>
                        <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--cream)]">{movie.titleVi}</h2>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="magic-focus shrink-0 w-11 h-11 rounded-full border border-[var(--gold)]/50 flex items-center justify-center text-[var(--gold-bright)] hover:bg-[var(--gold)]/10 cursor-pointer"
                        aria-label="Đóng trailer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="relative aspect-video bg-black border border-[var(--gold)]/30 shadow-[0_0_80px_rgba(232,194,119,0.15)]">
                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${movie.trailerId}?autoplay=1&rel=0`}
                        title={`Trailer ${movie.titleVi}`}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                    />
                </div>

                <a
                    href={`https://www.youtube.com/watch?v=${movie.trailerId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="magic-focus inline-flex items-center gap-2 mt-4 text-sm text-[var(--cream-muted)] hover:text-[var(--gold-bright)]"
                >
                    Video không phát được? Mở trên YouTube <ExternalLink size={14} />
                </a>
            </div>
        </div>
    );
}

export default function MoviesPage() {
    const pageRef = useRef(null);
    const heroRef = useRef(null);
    const [activeMovie, setActiveMovie] = useState(null);

    useParallax(heroRef);
    useReveal(pageRef);

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    const closeTrailer = useCallback(() => setActiveMovie(null), []);

    return (
        <div ref={pageRef} className="magic-page min-h-screen">
            <Header />

            {/* ---------- HERO ---------- */}
            <section ref={heroRef} className="relative h-[62vh] min-h-[460px] overflow-hidden">
                <div className="parallax-layer" style={layerStyle(0.8)}>
                    <NightSky />
                </div>
                <div className="parallax-layer" style={layerStyle(0.65)}>
                    <Moon className="w-24 h-24 md:w-32 md:h-32 top-[14%] left-[10%]" />
                </div>
                <div
                    className="parallax-layer"
                    style={{
                        ...layerStyle(0.45),
                        background:
                            "conic-gradient(from 190deg at 50% -10%, transparent 0deg, rgba(232,194,119,0.14) 12deg, rgba(232,194,119,0.04) 26deg, transparent 38deg)",
                    }}
                />
                <div className="parallax-layer" style={layerStyle(0.25)}>
                    <Candle style={{ top: "22%", right: "14%" }} delay={0.4} />
                    <Candle style={{ top: "38%", right: "26%" }} delay={1.6} height={40} className="hidden md:block" />
                    <Candle style={{ top: "30%", left: "24%" }} delay={2.2} height={36} className="hidden md:block" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.1)}>
                    <Fog className="bottom-0 h-[40%]" opacity={0.4} />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0c0806]" />

                <div
                    className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
                    style={{ ...layerStyle(0.35), opacity: "max(0, calc(1 - var(--scroll, 0) / 380))" }}
                >
                    <p className="ornament text-xs md:text-sm tracking-[0.4em] uppercase mb-5">Tầng hầm Tiệm Phép Thuật</p>
                    <h1 className="font-display font-semibold text-[clamp(3rem,8vw,6rem)] leading-none text-[var(--cream)] candle-glow">
                        Rạp Chiếu Bóng
                    </h1>
                    <p className="mt-6 max-w-xl text-lg md:text-xl text-[var(--cream-muted)] italic">
                        Tám phần phim, tám chuyến phiêu lưu. Chọn một tấm poster để xem trailer.
                    </p>
                </div>
            </section>

            {/* ---------- DANH SÁCH PHIM ---------- */}
            <section className="px-6 pb-24 pt-10">
                <div className="max-w-[1170px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
                    {movies.map((movie, index) => (
                        <MoviePoster key={movie.id} movie={movie} index={index} onPlay={setActiveMovie} />
                    ))}
                </div>
            </section>

            {/* ---------- DẪN SANG SẢN PHẨM ---------- */}
            <section className="relative py-24 px-6 bg-[var(--ink-soft)]">
                <div className="max-w-2xl mx-auto text-center" data-reveal>
                    <h2 className="font-display text-4xl md:text-5xl font-semibold text-[var(--cream)] candle-glow">
                        Mang một chút phép thuật về nhà
                    </h2>
                    <p className="mt-5 text-lg text-[var(--cream-muted)] italic">
                        Đũa phép, khăn bốn nhà, sách cổ và bản đồ đang chờ trên kệ.
                    </p>
                    <Link to="/products" className="btn-gold mt-10">
                        Xem tất cả sản phẩm <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            <Footer />

            {activeMovie && <TrailerModal movie={activeMovie} onClose={closeTrailer} />}
        </div>
    );
}
