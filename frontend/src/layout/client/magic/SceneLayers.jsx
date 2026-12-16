// Các lớp cảnh đêm tự vẽ bằng SVG/CSS cho hero parallax. Không dùng hình ảnh có bản quyền.

// Sinh số ngẫu nhiên có seed để vị trí sao giống nhau mỗi lần render
function seededRandom(seed) {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

const rand = seededRandom(9);
const STARS = Array.from({ length: 140 }, (_, i) => ({
    id: i,
    x: rand() * 100,
    y: rand() * 70,
    r: rand() < 0.12 ? 1.6 : 0.5 + rand() * 0.8,
    delay: rand() * 6,
    duration: 3 + rand() * 4,
}));

/** Bầu trời đêm: gradient + sao lấp lánh */
export function NightSky() {
    return (
        <div className="absolute inset-0">
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, #05060f 0%, #0a0a18 35%, #1a1014 68%, #2a1a0e 88%, #0c0806 100%)",
                }}
            />
            <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
                {STARS.map((s) => (
                    <circle
                        key={s.id}
                        cx={`${s.x}%`}
                        cy={`${s.y}%`}
                        r={s.r}
                        fill="#f4ead2"
                        className="twinkle"
                        style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.duration}s` }}
                    />
                ))}
            </svg>
        </div>
    );
}

/** Trăng tròn có quầng sáng */
export function Moon({ className = "" }) {
    return (
        <div className={`absolute ${className}`} aria-hidden="true">
            <div
                className="absolute -inset-24 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(244,226,180,0.22) 0%, rgba(244,226,180,0) 65%)" }}
            />
            <div
                className="relative w-full h-full rounded-full"
                style={{
                    background: "radial-gradient(circle at 38% 35%, #fbf3dc 0%, #eadbb2 45%, #c9b68a 100%)",
                    boxShadow: "0 0 60px 10px rgba(244,226,180,0.25)",
                }}
            >
                <span className="absolute rounded-full bg-[#cdbb8e]/50" style={{ width: "22%", height: "22%", top: "28%", left: "52%" }} />
                <span className="absolute rounded-full bg-[#cdbb8e]/40" style={{ width: "14%", height: "14%", top: "58%", left: "30%" }} />
                <span className="absolute rounded-full bg-[#cdbb8e]/35" style={{ width: "9%", height: "9%", top: "40%", left: "24%" }} />
            </div>
        </div>
    );
}

/** Dãy đồi xa */
export function FarHills() {
    return (
        <svg
            className="absolute bottom-0 left-0 w-full h-[55%]"
            viewBox="0 0 1440 400"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
        >
            <path
                d="M0 260 C 160 200 300 230 420 205 C 560 175 640 230 780 215 C 940 196 1080 150 1220 190 C 1320 218 1390 200 1440 210 L1440 400 L0 400 Z"
                fill="#1b1215"
                opacity="0.9"
            />
        </svg>
    );
}

const WINDOWS = [
    [912, 300], [940, 300], [1040, 300], [1012, 300], [940, 360], [1012, 360],
    [884, 250], [1088, 230], [1088, 290], [992, 180], [775, 300], [810, 360], [840, 360],
    [1150, 320],
];

/** Lâu đài trên đồi, có cửa sổ ánh nến */
export function Castle() {
    return (
        <svg
            className="absolute bottom-0 left-0 w-full h-[78%]"
            viewBox="0 0 1440 560"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
        >
            <defs>
                <filter id="window-glow" x="-200%" y="-200%" width="500%" height="500%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <linearGradient id="castle-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#140d0c" />
                    <stop offset="100%" stopColor="#0b0706" />
                </linearGradient>
            </defs>

            <g fill="url(#castle-fill)">
                {/* Cánh trái */}
                <rect x="780" y="320" width="95" height="180" />
                <rect x="760" y="262" width="36" height="238" />
                <polygon points="754,262 778,186 802,262" />
                {/* Tháp trái của khối chính */}
                <rect x="868" y="205" width="40" height="295" />
                <polygon points="862,205 888,118 914,205" />
                {/* Khối chính */}
                <rect x="900" y="270" width="182" height="230" />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <rect key={i} x={904 + i * 26} y="258" width="14" height="14" />
                ))}
                {/* Tháp nhọn cao nhất */}
                <rect x="978" y="140" width="38" height="135" />
                <polygon points="972,140 997,34 1022,140" />
                {/* Tháp phải */}
                <rect x="1068" y="182" width="46" height="318" />
                <polygon points="1061,182 1091,88 1121,182" />
                {/* Tháp nhỏ */}
                <rect x="1136" y="282" width="32" height="218" />
                <polygon points="1131,282 1152,216 1173,282" />
                <rect x="1112" y="360" width="80" height="140" />
            </g>

            {/* Cờ nhỏ trên đỉnh tháp */}
            <path d="M997 34 L997 14 L1016 20 L997 26" fill="none" stroke="#140d0c" strokeWidth="2" />

            <g fill="#f3c46b" filter="url(#window-glow)">
                {WINDOWS.map(([x, y]) => (
                    <rect key={`${x}-${y}`} x={x} y={y} width="7" height="12" rx="3.5" opacity="0.9" />
                ))}
            </g>

            {/* Ngọn đồi lâu đài đứng */}
            <path
                d="M0 470 C 200 430 380 470 560 452 C 700 438 760 492 900 496 C 1050 500 1180 470 1300 480 C 1370 486 1410 470 1440 474 L1440 560 L0 560 Z"
                fill="#0d0908"
            />
        </svg>
    );
}

/** Sương mù trôi ngang */
export function Fog({ className = "", slow = false, opacity = 0.5 }) {
    return (
        <div className={`absolute left-0 w-[200%] ${slow ? "fog-drift-slow" : "fog-drift"} ${className}`} aria-hidden="true">
            <div
                className="w-full h-full"
                style={{
                    opacity,
                    filter: "blur(18px)",
                    background:
                        "radial-gradient(ellipse 18% 55% at 10% 60%, rgba(200,190,175,0.35), transparent 70%)," +
                        "radial-gradient(ellipse 22% 50% at 32% 50%, rgba(200,190,175,0.28), transparent 70%)," +
                        "radial-gradient(ellipse 16% 60% at 52% 65%, rgba(200,190,175,0.32), transparent 70%)," +
                        "radial-gradient(ellipse 20% 50% at 74% 55%, rgba(200,190,175,0.3), transparent 70%)," +
                        "radial-gradient(ellipse 18% 55% at 94% 60%, rgba(200,190,175,0.3), transparent 70%)",
                }}
            />
        </div>
    );
}

/** Một cây nến bay */
export function Candle({ style, height = 54, delay = 0, className = "" }) {
    return (
        <div className={`absolute bob ${className}`} style={{ ...style, animationDelay: `${delay}s` }} aria-hidden="true">
            <div className="relative flex flex-col items-center">
                <div
                    className="absolute -top-10 w-24 h-24 rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(255,196,102,0.35) 0%, rgba(255,196,102,0) 60%)" }}
                />
                <div
                    className="flicker w-[9px] h-[20px] rounded-[50%_50%_45%_45%/60%_60%_40%_40%]"
                    style={{
                        background: "radial-gradient(ellipse at 50% 70%, #fff6d8 0%, #ffd27a 40%, #ff9d3a 80%, transparent 100%)",
                        boxShadow: "0 0 14px 4px rgba(255,190,90,0.55)",
                        animationDelay: `${delay * 0.37}s`,
                    }}
                />
                <div className="w-px h-[4px] bg-[#2a1a10]" />
                <div
                    className="w-[12px] rounded-t-[3px]"
                    style={{
                        height,
                        background: "linear-gradient(90deg, #cbbd9d 0%, #f4ead2 40%, #e2d4b2 70%, #a99a7a 100%)",
                    }}
                />
            </div>
        </div>
    );
}

/** Cú đưa thư bay ngang trời */
export function Owl({ className = "" }) {
    return (
        <div className={`absolute owl-fly ${className}`} aria-hidden="true">
            <svg width="54" height="26" viewBox="0 0 54 26">
                <g className="flap">
                    <path d="M27 13 Q 14 0 0 8 Q 12 9 18 15 Z" fill="#120c0a" />
                    <path d="M27 13 Q 40 0 54 8 Q 42 9 36 15 Z" fill="#120c0a" />
                </g>
                <ellipse cx="27" cy="15" rx="6" ry="7" fill="#120c0a" />
                <rect x="24" y="20" width="6" height="4" fill="#d9c7a0" />
            </svg>
        </div>
    );
}

/** Lớp gần nhất: chồng sách cổ bên trái, đũa phép bên phải */
export function Foreground() {
    return (
        <svg
            className="absolute bottom-0 left-0 w-full h-[42%]"
            viewBox="0 0 1440 300"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c9a25a" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#c9a25a" stopOpacity="0.1" />
                </linearGradient>
                <radialGradient id="wand-tip" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fff6d8" />
                    <stop offset="40%" stopColor="#e8c277" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#e8c277" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Mặt bàn gỗ */}
            <path d="M0 250 C 300 236 600 244 900 240 C 1150 236 1300 244 1440 238 L1440 300 L0 300 Z" fill="#0a0605" />

            {/* Chồng sách */}
            <g>
                <rect x="70" y="214" width="260" height="34" rx="3" fill="#2a130e" />
                <rect x="70" y="214" width="260" height="3" fill="url(#rim)" />
                <rect x="96" y="226" width="200" height="2" fill="#c9a25a" opacity="0.5" />
                <rect x="96" y="182" width="230" height="32" rx="3" fill="#13201a" />
                <rect x="96" y="182" width="230" height="3" fill="url(#rim)" />
                <rect x="120" y="193" width="40" height="10" fill="#c9a25a" opacity="0.55" />
                <rect x="82" y="152" width="214" height="30" rx="3" fill="#1d1528" />
                <rect x="82" y="152" width="214" height="3" fill="url(#rim)" />
                <rect x="104" y="164" width="170" height="2" fill="#c9a25a" opacity="0.45" />
                {/* Lông vũ */}
                <path d="M250 152 C 270 90 320 52 372 34 C 340 70 300 110 262 150 Z" fill="#d9ccb0" opacity="0.85" />
                <path d="M262 150 L 368 38" stroke="#8a7a5c" strokeWidth="1.2" />
                {/* Lọ mực */}
                <rect x="340" y="210" width="36" height="38" rx="6" fill="#0f0b14" />
                <rect x="348" y="202" width="20" height="10" rx="2" fill="#0f0b14" />
                <rect x="340" y="210" width="3" height="36" fill="#c9a25a" opacity="0.4" />
            </g>

            {/* Đũa phép */}
            <g>
                <path d="M1120 252 L 1330 150" stroke="#2b1a10" strokeWidth="9" strokeLinecap="round" />
                <path d="M1120 252 L 1170 228" stroke="#3a2416" strokeWidth="12" strokeLinecap="round" />
                <path d="M1120 252 L 1330 150" stroke="#c9a25a" strokeWidth="1" strokeOpacity="0.35" />
                <circle cx="1334" cy="148" r="30" fill="url(#wand-tip)" />
                <circle cx="1334" cy="148" r="3" fill="#fffbea" />
            </g>
        </svg>
    );
}

const SPARKS = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: 6 + rand() * 88,
    top: 20 + rand() * 70,
    delay: rand() * 5,
    size: 2 + rand() * 3,
}));

/** Đốm sáng li ti bay lên, dùng làm nền cho các section */
export function Sparks() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {SPARKS.map((s) => (
                <span
                    key={s.id}
                    className="absolute rounded-full sparkle-rise"
                    style={{
                        left: `${s.left}%`,
                        top: `${s.top}%`,
                        width: s.size,
                        height: s.size,
                        background: "#e8c277",
                        boxShadow: "0 0 8px 2px rgba(232,194,119,0.6)",
                        animationDelay: `${s.delay}s`,
                    }}
                />
            ))}
        </div>
    );
}
