// Cờ treo của một nhà, tự vẽ bằng SVG: màu nhà, chữ cái đầu, tên con vật và phẩm chất.
// Không dùng huy hiệu chính thức.
export default function HouseBanner({ house, delay = 0 }) {
    const { key, name, initial, animal, trait, main, dark, accent, textColor } = house;
    const gradientId = `banner-${key}`;

    return (
        <div className="sway" style={{ animationDelay: `${delay}s` }}>
            <svg viewBox="0 0 200 360" className="w-full h-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]" role="img" aria-label={`${name} house banner`}>
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={main} />
                        <stop offset="100%" stopColor={dark} />
                    </linearGradient>
                    {/* Nếp vải */}
                    <linearGradient id={`${gradientId}-fold`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#000" stopOpacity="0.25" />
                        <stop offset="22%" stopColor="#fff" stopOpacity="0.06" />
                        <stop offset="45%" stopColor="#000" stopOpacity="0.12" />
                        <stop offset="70%" stopColor="#fff" stopOpacity="0.05" />
                        <stop offset="100%" stopColor="#000" stopOpacity="0.3" />
                    </linearGradient>
                </defs>

                {/* Thanh treo */}
                <line x1="2" y1="14" x2="198" y2="14" stroke="#8a6a35" strokeWidth="6" strokeLinecap="round" />
                <circle cx="4" cy="14" r="7" fill="#c9a25a" />
                <circle cx="196" cy="14" r="7" fill="#c9a25a" />

                {/* Thân cờ đuôi én */}
                <path d="M16 18 H184 V330 L100 290 L16 330 Z" fill={`url(#${gradientId})`} />
                <path d="M16 18 H184 V330 L100 290 L16 330 Z" fill={`url(#${gradientId}-fold)`} />
                <path d="M28 30 H172 V306 L100 274 L28 306 Z" fill="none" stroke={accent} strokeWidth="2" opacity="0.85" />
                <rect x="16" y="18" width="168" height="10" fill={accent} opacity="0.9" />

                {/* Chữ cái đầu */}
                <text
                    x="100"
                    y="150"
                    textAnchor="middle"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontWeight="700"
                    fontSize="104"
                    fill={accent}
                >
                    {initial}
                </text>
                <line x1="62" y1="176" x2="138" y2="176" stroke={accent} strokeWidth="1.5" opacity="0.8" />
                <text
                    x="100"
                    y="206"
                    textAnchor="middle"
                    fontFamily="'EB Garamond', Georgia, serif"
                    fontSize="15"
                    letterSpacing="4"
                    fill={textColor}
                >
                    {animal.toUpperCase()}
                </text>
                <text
                    x="100"
                    y="232"
                    textAnchor="middle"
                    fontFamily="'EB Garamond', Georgia, serif"
                    fontStyle="italic"
                    fontSize="17"
                    fill={textColor}
                    opacity="0.85"
                >
                    {trait}
                </text>

                {/* Tua rua */}
                <line x1="16" y1="330" x2="16" y2="350" stroke={accent} strokeWidth="2" />
                <circle cx="16" cy="352" r="4" fill={accent} />
                <line x1="184" y1="330" x2="184" y2="350" stroke={accent} strokeWidth="2" />
                <circle cx="184" cy="352" r="4" fill={accent} />
            </svg>
            <p className="mt-4 text-center font-display text-2xl font-semibold text-[var(--cream)]">{name}</p>
        </div>
    );
}
