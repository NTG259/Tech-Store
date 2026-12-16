import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import './magic/magic.css';

// Thông tin liên hệ của tiệm: thay bằng thông tin thật khi có.
const CONTACT = {
    email: 'exclusive@gmail.com',
    phone: '+88015-88888-9999',
    address: '9 Crooked Lane, Wizarding Quarter',
};

const LINKS = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/movies', label: 'The Picture House' },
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
                            Crooked Lane <span className="italic text-[var(--gold-bright)]">Magic Shop</span>
                        </h2>
                        <p className="mt-4 max-w-sm text-[var(--cream-muted)] italic leading-relaxed">
                            Wands, robes, old books and curious objects for witches and wizards of every age.
                        </p>
                    </div>

                    {/* Khám phá */}
                    <nav aria-label="Footer links">
                        <h3 className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Explore</h3>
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
                        <h3 className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Contact</h3>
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
                    <p>© {new Date().getFullYear()} Crooked Lane Magic Shop.</p>
                    <p className="italic text-center md:text-right">
                        A fan-made shop, not affiliated with Warner Bros. or J.K. Rowling.
                    </p>
                </div>
            </div>
        </footer>
    );
}
