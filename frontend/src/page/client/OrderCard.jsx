import React, { useState } from "react";
import { message } from "antd";
import { updateOrdersAPI } from "../../service/order/api";
import "../../layout/client/magic/magic.css";

// Nhãn tiếng Việt và màu của từng trạng thái (tông trầm hợp theme tối)
const STATUS_CONFIG = {
    PENDING: { label: "Pending", color: "#e8c277" },
    SHIPPING: { label: "Shipping", color: "#8fb4e8" },
    DELIVERED: { label: "Delivered", color: "#c3a6ec" },
    CONFIRMED: { label: "Confirmed", color: "#a7cf92" },
    CANCELLED: { label: "Cancelled", color: "#e48b74" },
};

function StatusBadge({ status }) {
    // Nếu status truyền vào không khớp, mặc định lấy PENDING
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.PENDING;
    return (
        <span
            className="inline-flex items-center gap-2 px-3 py-1 text-xs tracking-[0.2em] uppercase border"
            style={{ color: config.color, borderColor: `${config.color}80` }}
        >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: config.color }} />
            {config.label}
        </span>
    );
}

function OrderHeader({ orderNumber, datePlaced, total, status }) {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 border-b border-[var(--gold)]/15 bg-[var(--ink)]/60">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
                <div>
                    <p className="magic-label !text-[11px]">Order</p>
                    <p className="font-display text-xl text-[var(--cream)]">#{orderNumber}</p>
                </div>
                <div>
                    <p className="magic-label !text-[11px]">Placed on</p>
                    <p className="text-[var(--cream-muted)]">{datePlaced}</p>
                </div>
                <div>
                    <p className="magic-label !text-[11px]">Total</p>
                    <p className="text-[var(--gold-bright)]">{total}</p>
                </div>
            </div>
            <StatusBadge status={status} />
        </div>
    );
}

function OrderProduct({ image, name, price, description, first }) {
    return (
        <div className={`flex flex-col sm:flex-row items-start gap-5 p-6 ${!first ? "border-t border-[var(--gold)]/10" : ""}`}>
            <div className="w-24 h-24 shrink-0 overflow-hidden border border-[var(--gold)]/25 bg-[var(--ink)]">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 w-full min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                    <p className="font-display text-xl text-[var(--cream)]">{name}</p>
                    <p className="text-[var(--cream-muted)] shrink-0">{price}</p>
                </div>
                <p className="text-[var(--cream-muted)]/80 leading-relaxed line-clamp-2">{description}</p>
            </div>
        </div>
    );
}

function OrderCard({ id, orderNumber, datePlaced, total, status, products, onUpdateSuccess }) {
    const [isUpdating, setIsUpdating] = useState(false);

    const handleUpdateStatus = async (newStatus) => {
        const orderId = id || orderNumber;

        try {
            setIsUpdating(true);

            await updateOrdersAPI(orderId, { status: newStatus });

            message.success(`Order updated!`);

            if (onUpdateSuccess) {
                onUpdateSuccess();
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật đơn hàng:", error);
            message.error("Update failed. Please try again!");
        } finally {
            setIsUpdating(false);
        }
    };

    const renderActionButtons = () => {
        const currentStatus = status ? status.toUpperCase() : "";

        if (currentStatus === "PENDING") {
            return (
                <button
                    type="button"
                    onClick={() => handleUpdateStatus("CANCELLED")}
                    disabled={isUpdating}
                    className="btn-ghost !py-2 !border-[#d9735e]/60 !text-[#f0a48f] hover:!bg-[#d9735e]/10 cursor-pointer"
                >
                    {isUpdating ? "Processing..." : "Cancel order"}
                </button>
            );
        }
        if (currentStatus === "SHIPPING") {
            return (
                <button type="button" disabled className="btn-ghost !py-2" title="This order is on its way and can't be cancelled">
                    Cancel order
                </button>
            );
        }
        if (currentStatus === "DELIVERED") {
            return (
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => handleUpdateStatus("CANCELLED")}
                        disabled={isUpdating}
                        className="btn-ghost !py-2 cursor-pointer"
                    >
                        Return
                    </button>
                    <button
                        type="button"
                        onClick={() => handleUpdateStatus("CONFIRMED")}
                        disabled={isUpdating}
                        className="btn-gold !py-2 cursor-pointer"
                    >
                        I've received it
                    </button>
                </div>
            );
        }
        return null;
    };

    const actionButtons = renderActionButtons();

    return (
        <div className="magic-card overflow-hidden">
            <OrderHeader orderNumber={orderNumber} datePlaced={datePlaced} total={total} status={status} />

            {products.map((p, i) => (
                <OrderProduct key={i} {...p} first={i === 0} />
            ))}

            {actionButtons && (
                <div className="border-t border-[var(--gold)]/15 bg-[var(--ink)]/40 p-4 flex justify-end">
                    {actionButtons}
                </div>
            )}
        </div>
    );
}

export default OrderCard;
