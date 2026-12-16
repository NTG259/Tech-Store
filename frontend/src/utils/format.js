// Định dạng tiền Việt Nam: 1250000 -> "1.250.000 ₫"
export const formatVND = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(Number(value) || 0);
