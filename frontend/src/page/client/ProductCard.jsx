import React from "react";
import { Link } from "react-router-dom";
import { message } from "antd";
import { Eye, ShoppingBag, Flame } from "lucide-react";
import { addToCart } from "../../service/cart/api";
import "../../layout/client/magic/magic.css";

const actionButtonClass =
    "magic-focus w-9 h-9 rounded-full flex items-center justify-center bg-[#0c0806]/85 border border-[var(--gold)]/40 text-[var(--gold-bright)] hover:bg-[var(--gold)] hover:text-[#1a0f08] transition-colors cursor-pointer";

export default function ProductCard({
    id,
    product_img: productImg,
    name,
    price,
    showAddToCart = true,
    category,
    stock_quantity: stockQuantity = 0,
    is_hot: isHot = false,
}) {
    // Kiểm tra trạng thái hết hàng (số lượng <= 0)
    const isOutOfStock = Number(stockQuantity) <= 0;

    const handleAddToCart = async (e) => {
        e.preventDefault();
        try {
            await addToCart({ product_id: id, quantity: 1 });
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
    }).format(price || 0);

    const categoryDisplay = typeof category === "object" ? category?.name : category;

    return (
        <div className="group flex flex-col w-full">
            <div className="relative aspect-[4/5] overflow-hidden border border-[var(--gold)]/25 bg-[var(--ink-soft)] transition-colors duration-300 group-hover:border-[var(--gold)]/70">
                {/* Ảnh sản phẩm */}
                <Link to={`/products/${id}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
                    <img
                        src={productImg || "https://placehold.co/400x500/17100b/b8a98a/png?text=Ch%C6%B0a+c%C3%B3+%E1%BA%A3nh"}
                        alt=""
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isOutOfStock ? "grayscale-[60%] opacity-70" : ""}`}
                    />
                </Link>
                {/* Ánh nến phủ nhẹ từ dưới lên */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0c0806]/70 via-transparent to-transparent" />
                <span className="absolute inset-2 border border-[var(--gold)]/15 pointer-events-none" />

                {/* Danh mục */}
                {categoryDisplay && (
                    <span className="absolute top-4 left-4 z-10 px-2.5 py-1 text-[11px] tracking-[0.2em] uppercase bg-[#0c0806]/80 border border-[var(--gold)]/40 text-[var(--gold-bright)]">
                        {categoryDisplay}
                    </span>
                )}

                {/* Nút xem và thêm vào giỏ */}
                <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 focus-within:opacity-100 focus-within:translate-x-0 transition-all duration-300">
                    <Link to={`/products/${id}`} className={actionButtonClass} aria-label={`Xem ${name}`}>
                        <Eye size={17} />
                    </Link>
                    {/* Chỉ hiển thị nút giỏ hàng khi còn hàng */}
                    {showAddToCart && !isOutOfStock && (
                        <button type="button" onClick={handleAddToCart} className={actionButtonClass} aria-label={`Thêm ${name} vào giỏ hàng`}>
                            <ShoppingBag size={17} />
                        </button>
                    )}
                </div>

                {/* Đang hot */}
                {isHot && !isOutOfStock && (
                    <span
                        className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] tracking-[0.15em] uppercase bg-[#0c0806]/80 border border-[#e8834a]/60 text-[#f3a66b]"
                        title="Sản phẩm đang hot"
                    >
                        <Flame size={13} className="flicker" /> Đang hot
                    </span>
                )}

                {/* Hết hàng */}
                {isOutOfStock && (
                    <div className="absolute bottom-0 left-0 z-10 w-full py-2.5 text-center text-xs tracking-[0.3em] uppercase bg-[#0c0806]/85 text-[var(--cream-muted)] border-t border-[var(--gold)]/25">
                        Hết hàng
                    </div>
                )}
            </div>

            {/* Thông tin sản phẩm */}
            <div className="mt-4 text-center">
                <Link
                    to={`/products/${id}`}
                    className="magic-focus font-display text-xl font-semibold leading-snug text-[var(--cream)] line-clamp-1 hover:text-[var(--gold-bright)] transition-colors"
                    title={name}
                >
                    {name}
                </Link>
                <p className="mt-1 text-lg text-[var(--gold)]">{formattedPrice}</p>
            </div>
        </div>
    );
}
