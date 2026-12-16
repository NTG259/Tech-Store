import React, { useEffect, useMemo, useState, useRef } from "react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import PageBanner from "../../layout/client/magic/PageBanner";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, X, AlertTriangle, ShoppingBag, ArrowRight } from "lucide-react";
import { getCart, updateCart, deleteCart } from "../../service/cart/api";
import { formatVND } from "../../utils/format";
import "../../layout/client/magic/magic.css";

const imgFallback = "https://placehold.co/100x100/17100b/b8a98a/png?text=%E2%9C%A6";

function QtySpinner({ value, onChange }) {
    return (
        <div className="flex items-center h-10 border border-[var(--gold)]/40 w-[116px]">
            <button
                type="button"
                onClick={() => onChange(value - 1)}
                className="magic-focus w-9 h-full flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-colors cursor-pointer"
                aria-label="Decrease quantity"
            >
                <Minus size={15} />
            </button>
            <span className="flex-1 text-center font-display text-xl text-[var(--cream)] select-none">
                {String(value).padStart(2, "0")}
            </span>
            <button
                type="button"
                onClick={() => onChange(value + 1)}
                className="magic-focus w-9 h-full flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-colors cursor-pointer"
                aria-label="Increase quantity"
            >
                <Plus size={15} />
            </button>
        </div>
    );
}

function CartRow({ image, name, unitPrice, qty, onQtyChange, onRemove }) {
    const subtotal = unitPrice * qty;

    return (
        <div className="magic-card relative grid grid-cols-[64px_1fr] md:grid-cols-[minmax(0,1fr)_150px_150px_140px_40px] items-center gap-x-5 gap-y-3 p-4 md:px-6">
            <div className="flex items-center gap-4 col-span-2 md:col-span-1 min-w-0">
                <div className="w-16 h-16 shrink-0 overflow-hidden border border-[var(--gold)]/25 bg-[var(--ink)]">
                    <img src={image} alt={name} className="w-full h-full object-cover" />
                </div>
                <span className="font-display text-xl text-[var(--cream)] truncate pr-8 md:pr-0">{name}</span>
            </div>

            <span className="text-[var(--cream-muted)] col-span-2 md:col-span-1">
                <span className="md:hidden magic-label !inline mr-2">Price</span>
                {formatVND(unitPrice)}
            </span>

            <div className="col-span-1">
                <QtySpinner value={qty} onChange={onQtyChange} />
            </div>

            <span className="text-right md:text-left text-[var(--gold-bright)] font-medium">{formatVND(subtotal)}</span>

            <button
                type="button"
                onClick={onRemove}
                className="magic-focus absolute top-3 right-3 md:static w-8 h-8 rounded-full flex items-center justify-center text-[var(--cream-muted)] border border-[var(--gold)]/25 hover:text-[#e48b74] hover:border-[#e48b74]/60 transition-colors cursor-pointer"
                aria-label={`Remove ${name} from cart`}
            >
                <X size={15} />
            </button>
        </div>
    );
}

export default function Cart() {
    const navigate = useNavigate();
    
    const [items, setItems] = useState([]);
    const [invalidItems, setInvalidItems] = useState([]);
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const itemsRef = useRef(items);
    const isModifiedRef = useRef(false);
    
    useEffect(() => {
        itemsRef.current = items;
    }, [items]);

    // HÀM ĐỒNG BỘ: Chỉ gọi API updateCart khi có thao tác +/- số lượng
    const syncCartWithServer = async () => {
        if (!isModifiedRef.current) return;

        const payloads = itemsRef.current
            .filter((it) => it.qty > 0)
            .map((it) => ({
                product_id: it.id, // Đảm bảo Backend cần productId ở đây
                quantity: it.qty,
            }));

        try {
            await Promise.all(payloads.map((p) => updateCart(p)));
            isModifiedRef.current = false;
        } catch (err) {
            console.error("Lỗi đồng bộ giỏ hàng", err);
        }
    };

    // BẮT SỰ KIỆN CHUYỂN TAB / ĐÓNG TRANG
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                syncCartWithServer();
            }
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            syncCartWithServer(); 
        };
    }, []); 

    const handleCheckout = async (e) => {
        e.preventDefault();
        if (invalidItems.length > 0) return; 
        
        await syncCartWithServer(); 
        navigate("/checkout");
    };

    // FETCH GIỎ HÀNG TỪ SERVER
    useEffect(() => {
        let alive = true;

        const fetchCart = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await getCart();
                
                const cartItems = res?.data?.cart_items ?? [];
                const resInvalidItems = res?.data?.invalid_items ?? [];

                const normalized = (Array.isArray(cartItems) ? cartItems : []).map((ci) => {
                    const product = ci?.product ?? {};
                    const name = product?.name ?? ci?.name ?? "Unknown product";
                    const unitPrice = Number(ci?.price ?? product?.price ?? 0);
                    const qty = Number(ci?.quantity ?? ci?.qty ?? 0);
                    const image = product?.product_img || product?.image || imgFallback;

                    return {
                        id: product?.id, // Lấy ID của Product để update/delete
                        cartItemId: ci?.id, 
                        name,
                        unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
                        qty: Number.isFinite(qty) ? qty : 0,
                        image,
                    };
                });

                if (!alive) return;
                setItems(normalized.filter((it) => it.qty > 0));
                setInvalidItems(resInvalidItems);
                
            } catch (e) {
                if (!alive) return;
                setError(e?.message || "Could not load your cart. Please try again.");
                setItems([]);
                setInvalidItems([]);
            } finally {
                if (!alive) return;
                setLoading(false);
            }
        };

        fetchCart();
        return () => { alive = false; };
    }, []);

    // ---------------- LÔ-GIC XÓA VÀ CẬP NHẬT ----------------

    // 1. Hàm xóa sản phẩm hợp lệ
    const removeItem = async (productId) => {
        setItems((prev) => prev.filter((it) => it.id !== productId));
        try {
            await deleteCart(productId); // Gọi API xóa lập tức
        } catch (err) {
            console.error("Lỗi xóa item khỏi giỏ hàng", err);
        }
    };

    // 2. Hàm xóa sản phẩm KHÔNG hợp lệ (ngừng kinh doanh)
    const removeInvalidItem = async (productId) => {
        if (!productId) return;
        
        setInvalidItems((prev) => prev.filter((it) => {
            const currentId = it.product_response?.id || it.product?.id;
            return currentId !== productId;
        }));
        
        try {
            await deleteCart(productId); // Gọi API xóa lập tức
        } catch (err) {
            console.error("Lỗi xóa sản phẩm ngừng kinh doanh", err);
        }
    }

    // 3. Hàm cập nhật số lượng (+ / -)
    const updateQty = (id, qty) => {
        if (qty === 0) {
            removeItem(id); // Nếu giảm về 0 -> Gọi hàm xóa
        } else {
            setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty } : it)));
            // CHỈ ĐÁNH DẤU MODIFIED KHI THAY ĐỔI SỐ LƯỢNG (để auto-save khi chuyển tab)
            isModifiedRef.current = true;
        }
    };

    const subtotal = useMemo(
        () => items.reduce((sum, it) => sum + it.unitPrice * it.qty, 0),
        [items]
    );

    const checkoutDisabled = invalidItems.length > 0 || items.length === 0;

    return (
        <div className="magic-page min-h-screen">
            <Header />
            <PageBanner eyebrow="Your satchel" title="Shopping" highlight="cart" />

            <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24">
                {loading ? (
                    <div className="py-20 text-center text-[var(--cream-muted)] italic">Opening your satchel...</div>
                ) : error ? (
                    <div className="py-20 text-center">
                        <p className="text-[var(--cream-muted)] mb-6">{error}</p>
                        <button type="button" onClick={() => window.location.reload()} className="btn-gold cursor-pointer">
                            Try again
                        </button>
                    </div>
                ) : (items.length > 0 || invalidItems.length > 0) ? (
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">
                        <div>
                            {/* DANH SÁCH SẢN PHẨM HỢP LỆ */}
                            {items.length > 0 && (
                                <>
                                    <div className="hidden md:grid grid-cols-[minmax(0,1fr)_150px_150px_140px_40px] gap-x-5 px-6 pb-3 magic-label">
                                        <span>Item</span>
                                        <span>Price</span>
                                        <span>Quantity</span>
                                        <span>Subtotal</span>
                                        <span />
                                    </div>
                                    <div className="flex flex-col gap-3 mb-8">
                                        {items.map((item) => (
                                            <CartRow
                                                key={item.id}
                                                {...item}
                                                onQtyChange={(qty) => updateQty(item.id, qty)}
                                                onRemove={() => removeItem(item.id)}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* CẢNH BÁO SẢN PHẨM NGỪNG KINH DOANH */}
                            {invalidItems.length > 0 && (
                                <div className="p-5 border border-[#d9735e]/40 bg-[#2a120c]/60">
                                    <h3 className="font-display text-2xl text-[#f0a48f] mb-4 flex items-center gap-2">
                                        <AlertTriangle size={22} /> Items that can't be checked out
                                    </h3>
                                    <div className="flex flex-col gap-3">
                                        {invalidItems.map((invalidItem, index) => {
                                            const productData = invalidItem.product_response || invalidItem.product || {};
                                            const name = productData.name || "Unknown item";
                                            const image = productData.product_img || imgFallback;
                                            const deleteId = productData.id;

                                            return (
                                                <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-[var(--ink)]/70 border border-[var(--gold)]/10">
                                                    <div className="flex items-center gap-4 opacity-75">
                                                        <img src={image} alt={name} className="w-14 h-14 object-cover grayscale" />
                                                        <div>
                                                            <h4 className="text-[var(--cream)] line-through">{name}</h4>
                                                            <p className="text-sm text-[#e48b74]">{invalidItem.reason}</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeInvalidItem(deleteId)}
                                                        className="btn-ghost !py-2 text-sm !border-[#d9735e]/60 !text-[#f0a48f] cursor-pointer"
                                                    >
                                                        Remove from cart
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* TỔNG TIỀN & NÚT CHECKOUT */}
                        <aside className="magic-card p-7 lg:sticky lg:top-[96px]">
                            <h3 className="font-display text-2xl font-semibold text-[var(--cream)] mb-5">Order summary</h3>
                            <div className="flex items-center justify-between py-3 border-b border-[var(--gold)]/15">
                                <span className="text-[var(--cream-muted)]">Subtotal</span>
                                <span className="text-[var(--cream)]">{formatVND(subtotal)}</span>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-[var(--gold)]/15">
                                <span className="text-[var(--cream-muted)]">Shipping</span>
                                <span className="text-[#a7cf92]">Free</span>
                            </div>
                            <div className="flex items-center justify-between pt-4">
                                <span className="text-[var(--cream)]">Total</span>
                                <span className="font-display text-3xl text-[var(--gold-bright)]">{formatVND(subtotal)}</span>
                            </div>

                            {invalidItems.length > 0 && (
                                <p className="magic-error-text mt-4 italic">
                                    * Please remove discontinued items before checking out.
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={handleCheckout}
                                disabled={checkoutDisabled}
                                className="btn-gold w-full justify-center mt-6 cursor-pointer"
                            >
                                Checkout <ArrowRight size={18} />
                            </button>
                            <Link to="/products" className="magic-focus block text-center mt-4 text-sm text-[var(--cream-muted)] hover:text-[var(--gold-bright)] transition-colors">
                                Continue shopping
                            </Link>
                        </aside>
                    </div>
                ) : (
                    <div className="text-center py-20 flex flex-col items-center gap-4">
                        <ShoppingBag size={56} strokeWidth={1} className="text-[var(--gold)]" />
                        <p className="font-display text-3xl text-[var(--cream)]">Your satchel is empty</p>
                        <p className="text-[var(--cream-muted)] italic">Visit the storeroom and pick out a few magical things.</p>
                        <Link to="/products" className="btn-gold mt-4">
                            Continue shopping <ArrowRight size={18} />
                        </Link>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
