// Cờ treo của một nhà: thanh treo, ảnh cờ (cắt từ docs/image.png) và tua rua bên dưới.
export default function HouseBanner({ house, delay = 0 }) {
    const { name, image, accent } = house;

    return (
        <div className="sway" style={{ animationDelay: `${delay}s` }}>
            <div className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]">
                {/* Thanh treo */}
                <div className="relative h-3 mx-[-6px]">
                    <div className="absolute inset-x-1 top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-[#8a6a35]" />
                    <span className="absolute left-0 top-0 h-3 w-3 rounded-full bg-[#c9a25a]" />
                    <span className="absolute right-0 top-0 h-3 w-3 rounded-full bg-[#c9a25a]" />
                </div>

                {/* Ảnh cờ */}
                <img
                    src={image}
                    alt={`${name} house crest`}
                    loading="lazy"
                    className="block w-full h-auto"
                    style={{ borderTop: `4px solid ${accent}` }}
                />

                {/* Tua rua */}
                <div className="flex justify-between px-1" style={{ borderTop: `3px solid ${accent}` }}>
                    {Array.from({ length: 9 }, (_, i) => (
                        <span key={i} className="block h-3 w-[2px] rounded-b" style={{ background: accent }} />
                    ))}
                </div>
            </div>
            <p className="mt-4 text-center font-display text-2xl font-semibold text-[var(--cream)]">{name}</p>
        </div>
    );
}
