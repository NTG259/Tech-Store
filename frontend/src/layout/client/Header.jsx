import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ConfigProvider, Dropdown, message } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, User, LogIn, Menu, X } from 'lucide-react';
import { logoutAPI } from '../../service/auth/api';
import { clearAuthStorage } from '../../service/auth/storage';
import { logout } from '../../service/auth/authSlice';
import magicAntdTheme from './magic/antdTheme';
import './magic/magic.css';

const NAV_LINKS = [
    { to: '/', label: 'Trang chủ', end: true },
    { to: '/products', label: 'Sản phẩm' },
    { to: '/movies', label: 'Phim' },
];

const navLinkClass = ({ isActive }) =>
    `magic-focus relative py-1 tracking-wide transition-colors ${
        isActive
            ? 'text-[var(--gold-bright)] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-px after:bg-[var(--gold)]'
            : 'text-[var(--cream-muted)] hover:text-[var(--cream)]'
    }`;

const iconButtonClass =
    'magic-focus w-10 h-10 rounded-full flex items-center justify-center text-[var(--cream-muted)] hover:text-[var(--gold-bright)] hover:bg-[var(--gold)]/10 transition-colors cursor-pointer';

export default function Header() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logoutAPI();
        } catch {
            // Bỏ qua lỗi BE, vẫn xóa token phía FE
        } finally {
            clearAuthStorage();
            dispatch(logout());
            message.success('Đã đăng xuất');
            navigate('/login');
        }
    };

    const handleMenuClick = ({ key }) => {
        if (key === 'logout') {
            handleLogout();
        }
    };

    // Menu tài khoản, thêm Dashboard nếu là ADMIN
    const getMenuItems = () => {
        const items = [
            { key: 'profile', label: <Link to="/profile">Trang cá nhân</Link> },
            { key: 'orders', label: <Link to="/orders">Lịch sử mua hàng</Link> },
        ];
        if (user?.role === 'ADMIN') {
            items.push({ key: 'dashboard', label: <Link to="/dashboard">Dashboard</Link> });
        }
        items.push({ key: 'logout', label: <span>Đăng xuất</span> });
        return items;
    };

    return (
        <header className="magic-page sticky top-0 z-50 border-b border-[var(--gold)]/20 bg-[#0c0806]/85 backdrop-blur-md">
            <div className="max-w-[1170px] mx-auto px-4 md:px-6 h-[72px] flex items-center justify-between gap-6">
                {/* Logo */}
                <Link to="/" className="magic-focus font-display text-2xl font-semibold leading-none text-[var(--cream)] whitespace-nowrap">
                    Hẻm <span className="italic text-[var(--gold-bright)]">Xéo</span>
                </Link>

                {/* Nav desktop */}
                <nav className="hidden md:flex items-center gap-10 text-[17px]" aria-label="Điều hướng chính">
                    {NAV_LINKS.map((link) => (
                        <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Icons */}
                <div className="flex items-center gap-1">
                    <Link to="/cart" className={iconButtonClass} aria-label="Giỏ hàng">
                        <ShoppingBag size={21} strokeWidth={1.6} />
                    </Link>

                    {isAuthenticated ? (
                        <ConfigProvider theme={magicAntdTheme}>
                            <Dropdown
                                menu={{ items: getMenuItems(), onClick: handleMenuClick }}
                                trigger={['click']}
                                placement="bottomRight"
                            >
                                <button type="button" className={iconButtonClass} aria-label="Tài khoản">
                                    <User size={21} strokeWidth={1.6} />
                                </button>
                            </Dropdown>
                        </ConfigProvider>
                    ) : (
                        <Link to="/login" className={iconButtonClass} aria-label="Đăng nhập">
                            <LogIn size={21} strokeWidth={1.6} />
                        </Link>
                    )}

                    <button
                        type="button"
                        className={`${iconButtonClass} md:hidden`}
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Nav mobile */}
            {isMenuOpen && (
                <nav className="md:hidden border-t border-[var(--gold)]/15 px-4 py-4 flex flex-col gap-4 text-lg" aria-label="Điều hướng chính">
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={navLinkClass}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            )}
        </header>
    );
}
