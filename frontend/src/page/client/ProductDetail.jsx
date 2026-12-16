import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Flame, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { message } from "antd";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import { fetchProductDetailAPI } from "../../service/product/api";
import { addToCart } from "../../service/cart/api";
import { Sparks } from "../../layout/client/magic/SceneLayers";
import "../../layout/client/magic/magic.css";

export function ProductDetail() {
    const { id } = useParams();
    const [qty, setQty] = useState(1);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const loadProduct = async () => {
            setLoading(true);
            try {
                const res = await fetchProductDetailAPI(id);
                if (res && res.data) {
                    setProduct(res.data);
                } else {
                    message.error("Không lấy được thông tin sản phẩm");
                }
            } catch {
                message.error("Lỗi khi tải thông tin sản phẩm");
            } finally {
                setLoading(false);
            }
        };

        loadProduct();
    }, [id]);

    const handleDecrease = () => setQty((q) => Math.max(1, q - 1));
    const handleIncrease = () => setQty((q) => q + 1);

    const handleAddToCart = async () => {
        if (!product) return;
        try {
            await addToCart({ product_id: product.id, quantity: qty });
            message.success("Đã thêm vào giỏ hàng");
        } catch (err) {
            const errMsg =
                err?.message ||
                err?.error ||
                err?.data?.message ||
                err?.response?.data?.message ||
                "Thêm vào giỏ hàng thất bại";
            message.error(errMsg);
        }
    };

    const formattedPrice = new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(product?.price || 0);

    const categoryDisplay =
        typeof product?.category === "object" ? product?.category?.name : product?.category;
    const isOutOfStock = !product || Number(product.stock_quantity) <= 0;

    return (
        <div className="magic-page min-h-screen">
            <Header />

            <main className="relative overflow-hidden">
                {/* Ánh nến phía sau khu trưng bày */}
                <div
                    className="absolute -top-40 -left-40 w-[720px] h-[720px] rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(232,194,119,0.10) 0%, transparent 65%)" }}
                    aria-hidden="true"
                />
                <Sparks />

                <div className="relative max-w-[1170px] mx-auto px-6 pt-10 pb-24">
                    <Link
                        to="/products"
                        className="magic-focus inline-flex items-center gap-2 text-[var(--cream-muted)] hover:text-[var(--gold-bright)] transition-colors mb-10"
                    >
                        <ArrowLeft size={18} /> Quay lại kho đồ
                    </Link>

                    {loading ? (
                        <div className="flex items-center justify-center h-72">
                            <p className="text-[var(--cream-muted)] italic">Đang mở tủ kính...</p>
                        </div>
                    ) : !product ? (
                        <div className="flex flex-col items-center justify-center h-72 gap-4 text-center">
                            <p className="font-display text-3xl text-[var(--cream)]">Không tìm thấy món đồ này</p>
                            <Link to="/products" className="btn-ghost">Xem các món đồ khác</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
                            {/* Ảnh sản phẩm trong tủ kính */}
                            <div className="relative aspect-[4/5] border border-[var(--gold)]/35 bg-[var(--ink-soft)] overflow-hidden group">
                                <img
                                    src={
                                        product.product_img ||
                                        "https://placehold.co/500x625/17100b/b8a98a/png?text=Ch%C6%B0a+c%C3%B3+%E1%BA%A3nh"
                                    }
                                    alt={product.name}
                                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isOutOfStock ? "grayscale-[60%] opacity-70" : ""}`}
                                />
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0c0806]/60 via-transparent to-transparent" />
                                <span className="absolute inset-3 border border-[var(--gold)]/20 pointer-events-none" />
                                {product.is_hot && !isOutOfStock && (
                                    <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1 text-xs tracking-[0.15em] uppercase bg-[#0c0806]/80 border border-[#e8834a]/60 text-[#f3a66b]">
                                        <Flame size={14} className="flicker" /> Đang hot
                                    </span>
                                )}
                            </div>

                            {/* Thông tin */}
                            <div className="flex flex-col md:pt-4">
                                {categoryDisplay && (
                                    <p className="text-xs tracking-[0.35em] uppercase text-[var(--gold)]">{categoryDisplay}</p>
                                )}
                                <h1 className="mt-3 font-display font-semibold text-4xl lg:text-5xl leading-tight text-[var(--cream)] candle-glow">
                                    {product.name}
                                </h1>

                                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <p className="font-display text-3xl text-[var(--gold-bright)]">{formattedPrice}</p>
                                    <span
                                        className={`inline-flex items-center gap-2 px-3 py-1 text-xs tracking-[0.2em] uppercase border ${
                                            isOutOfStock
                                                ? "border-[var(--cream-muted)]/30 text-[var(--cream-muted)]"
                                                : "border-[#7fa86b]/50 text-[#a7cf92]"
                                        }`}
                                    >
                                        <span className={`w-1.5 h-1.5 rounded-full ${isOutOfStock ? "bg-[var(--cream-muted)]" : "bg-[#a7cf92]"}`} />
                                        {isOutOfStock ? "Hết hàng" : `Còn ${product.stock_quantity} món`}
                                    </span>
                                </div>

                                <div className="ornament my-8" aria-hidden="true">
                                    <Sparkles size={16} />
                                </div>

                                <p className="text-lg leading-relaxed text-[var(--cream-muted)] whitespace-pre-line">
                                    {product.description || "Món đồ này chưa có lời giới thiệu."}
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-4">
                                    {/* Chọn số lượng */}
                                    <div className="flex items-center h-12 border border-[var(--gold)]/40">
                                        <button
                                            type="button"
                                            onClick={handleDecrease}
                                            disabled={qty <= 1}
                                            className="magic-focus w-12 h-full flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)]/10 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
                                            aria-label="Giảm số lượng"
                                        >
                                            <Minus size={18} />
                                        </button>
                                        <span className="w-12 text-center font-display text-2xl text-[var(--cream)] select-none" aria-live="polite">
                                            {qty}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleIncrease}
                                            className="magic-focus w-12 h-full flex items-center justify-center text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-colors cursor-pointer"
                                            aria-label="Tăng số lượng"
                                        >
                                            <Plus size={18} />
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleAddToCart}
                                        disabled={isOutOfStock}
                                        className="btn-gold h-12 !py-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                    >
                                        <ShoppingBag size={18} /> Thêm vào giỏ
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default ProductDetail;
