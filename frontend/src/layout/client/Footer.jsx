import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import './magic/magic.css';

// Thông tin liên hệ của tiệm: thay bằng thông tin thật khi có.
const CONTACT = {
    email: 'exclusive@gmail.com',
    phone: '+88015-88888-9999',
    address: 'Số 9, Hẻm Xéo, Phố Phép Thuật',
};

const LINKS = [
    { to: '/', label: 'Trang chủ' },
    { to: '/products', label: 'Sản phẩm' },
    { to: '/movies', label: 'Rạp Chiếu Bóng' },
];

export default function Footer() {
    return (
        <footer className="magic-page relative mt-20 border-t border-[var(--gold)]/20">
            {/* Ngôi sao giữa đường viền trên */}
            <div className="absolute left-1/2 -top-4 -translate-x-1/2 px-4 bg-[var(--ink)] text-[var(--gold)]" aria-hidden="true">
                <Sparkles size={30} strokeWidth={1.2} />
            </div>

            <div className="max-w-[1170px] mx-auto px-6 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1.2fr] gap-12">
                    {/* Thương hiệu */}
                    <div>
                        <h2 className="font-display text-3xl font-semibold leading-tight text-[var(--cream)]">
                            Tiệm Phép Thuật <span className="italic text-[var(--gold-bright)]">Hẻm Xéo</span>
                        </h2>
                        <p className="mt-4 max-w-sm text-[var(--cream-muted)] italic leading-relaxed">
                            Đũa phép, áo choàng, sách cổ và những món đồ kỳ bí cho phù thủy ở mọi lứa tuổi.
                        </p>
                    </div>

                    {/* Khám phá */}
                    <nav aria-label="Liên kết chân trang">
                        <h3 className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Khám phá</h3>
                        <ul className="flex flex-col gap-3">
                            {LINKS.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="magic-focus text-[var(--cream-muted)] hover:text-[var(--gold-bright)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Liên hệ */}
                    <div>
                        <h3 className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Liên hệ</h3>
                        <ul className="flex flex-col gap-3 text-[var(--cream-muted)]">
                            <li className="flex items-center gap-3">
                                <Mail size={17} strokeWidth={1.5} className="shrink-0 text-[var(--gold)]" />
                                <a href={`mailto:${CONTACT.email}`} className="magic-focus hover:text-[var(--gold-bright)] transition-colors">
                                    {CONTACT.email}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={17} strokeWidth={1.5} className="shrink-0 text-[var(--gold)]" />
                                <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`} className="magic-focus hover:text-[var(--gold-bright)] transition-colors">
                                    {CONTACT.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={17} strokeWidth={1.5} className="shrink-0 text-[var(--gold)]" />
                                <span>{CONTACT.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 pt-6 border-t border-[var(--gold)]/15 flex flex-col md:flex-row gap-2 items-center justify-between text-sm text-[var(--cream-muted)]/70">
                    <p>© {new Date().getFullYear()} Tiệm Phép Thuật Hẻm Xéo.</p>
                    <p className="italic text-center md:text-right">
                        Cửa hàng của người hâm mộ, không liên kết với Warner Bros. hay J.K. Rowling.
                    </p>
                </div>
            </div>
        </footer>
    );
}
