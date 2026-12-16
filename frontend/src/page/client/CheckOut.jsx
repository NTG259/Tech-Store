import React, { useEffect, useState } from "react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import PageBanner from "../../layout/client/magic/PageBanner";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import { Truck } from "lucide-react";
import { getCart, checkoutCart } from "../../service/cart/api";
import "../../layout/client/magic/magic.css";

const imgFallback = "https://placehold.co/100x100/17100b/b8a98a/png?text=%E2%9C%A6";

// --- Ô nhập liệu ---
function BillingField({ label, required, type = "text", multiline = false, value, onChange, name, placeholder }) {
    const id = `billing-${name}`;
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="magic-label">
                {label}
                {required && <span className="text-[#e48b74] ml-1">*</span>}
            </label>
            {multiline ? (
                <textarea
                    id={id}
                    name={name}
                    rows={5}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="magic-input resize-none"
                />
            ) : (
                <input
                    id={id}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="magic-input h-[50px]"
                />
            )}
        </div>
    );
}

// --- Ô chọn ---
function SelectField({ label, required, options = [], value, onChange, name }) {
    const id = `billing-${name}`;
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="magic-label">
                {label}
                {required && <span className="text-[#e48b74] ml-1">*</span>}
            </label>
            <select id={id} name={name} value={value} onChange={onChange} className="magic-input h-[50px] cursor-pointer">
                <option value="" disabled>-- Chọn {label.toLowerCase()} --</option>
                {options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                        {opt.name}
                    </option>
                ))}
            </select>
        </div>
    );
}

function OrderItem({ image, name, quantity, price }) {
    return (
        <div className="flex items-center justify-between gap-4 py-3">
            <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-14 h-14 shrink-0 border border-[var(--gold)]/25 bg-[var(--ink)]">
                    <img src={image} alt={name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[var(--gold)] text-[#1a0f08] text-xs font-semibold flex items-center justify-center">
                        {quantity}
                    </span>
                </div>
                <span className="text-[var(--cream)] truncate">{name}</span>
            </div>
            <span className="text-[var(--cream-muted)] shrink-0">{price}</span>
        </div>
    );
}

export default function CheckOut() {
    const [payMethod, setPayMethod] = useState("cod");
    
    const [form, setForm] = useState({
        full_name: "",
        specificAddress: "", // Đổi tên để tránh nhầm với địa chỉ tổng
        phone: "",
        notes: "",
    });

    // --- State cho Dropdown API ---
    const [cities, setCities] = useState([]);
    const [wards, setWards] = useState([]);
    
    // Lưu lại cả ID (để fetch cấp dưới) và Name (để gộp chuỗi)
    const [selectedCity, setSelectedCity] = useState({ id: "", name: "" });
    const [selectedWard, setSelectedWard] = useState({ id: "", name: "" });

    const [cartItems, setCartItems] = useState([]);
    const [subTotal, setSubTotal] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const navigate = useNavigate();

    // 1. Fetch Danh sách Thành phố khi component mount
    // 1. Fetch Danh sách Thành phố
    useEffect(() => {
        const fetchCities = async () => {
            try {
                const res = await fetch("http://localhost:8082/api/address/provinces");
                const data = await res.json();
                
                // Trỏ đúng vào mảng 'provinces' và map lại thuộc tính 'code' thành 'id'
                if (data && data.provinces) {
                    const mappedCities = data.provinces.map((p) => ({
                        id: p.code, 
                        name: p.name
                    }));
                    setCities(mappedCities);
                } else {
                    setCities([]);
                }
            } catch (error) {
                console.error("Lỗi khi lấy danh sách thành phố:", error);
            }
        };
        fetchCities();
    }, []);

    // 2. Fetch Danh sách Xã/Phường
    // 2. Fetch Danh sách Xã/Phường
    useEffect(() => {
        const fetchWards = async () => {
            if (!selectedCity.id) {
                setWards([]);
                return;
            }
            try {
                const res = await fetch(`http://localhost:8082/api/address/wards?provinceId=${selectedCity.id}`);
                const data = await res.json();
                
                let mappedWards = [];
                
                // Trỏ đúng vào mảng 'communes' dựa trên response mới
                if (data && data.communes) {
                    mappedWards = data.communes.map((w) => ({
                        id: w.code,
                        name: w.name
                    }));
                } else if (Array.isArray(data)) {
                    // Dự phòng trường hợp API trả thẳng về mảng
                    mappedWards = data.map((w) => ({
                        id: w.code || w.id,
                        name: w.name
                    }));
                }
                
                setWards(mappedWards);
            } catch (error) {
                console.error("Lỗi khi lấy danh sách xã/phường:", error);
            }
        };
        fetchWards();
    }, [selectedCity.id]);

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const res = await getCart();
                const items = res?.data?.cart_items ?? [];
                setCartItems(items);

                const total = items.reduce((sum, it) => {
                    const unitPrice = Number(it?.price ?? it?.product?.price ?? 0);
                    const qty = Number(it?.quantity ?? it?.qty ?? 0);
                    return sum + (Number.isFinite(unitPrice * qty) ? unitPrice * qty : 0);
                }, 0);
                setSubTotal(total);
            } catch {
                message.error("Không thể tải giỏ hàng để thanh toán");
            }
        };

        fetchCart();
    }, []);

    const formatCurrency = (value) =>
        new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(value || 0);

    // --- Hàm xử lý thay đổi Dropdown ---
    const handleCityChange = (e) => {
        const cityId = e.target.value;
        const cityObj = cities.find(c => c.id.toString() === cityId);
        setSelectedCity({ id: cityId, name: cityObj?.name || "" });
        // Reset Ward khi đổi City
        setSelectedWard({ id: "", name: "" });
    };

    const handleWardChange = (e) => {
        const wardId = e.target.value;
        const wardObj = wards.find(w => w.id.toString() === wardId);
        setSelectedWard({ id: wardId, name: wardObj?.name || "" });
    };

    // --- Hàm xử lý khi nhấn Place Order ---
    const handlePlaceOrder = async () => {
        if (!form.full_name || !form.phone || !selectedCity.name || !selectedWard.name || !form.specificAddress) {
            message.error("Vui lòng nhập đầy đủ thông tin giao hàng (Họ tên, Thành phố, Xã, Địa chỉ cụ thể, SĐT)");
            return;
        }

        if (!cartItems.length) {
            message.error("Giỏ hàng trống, không thể đặt hàng");
            return;
        }

        // Gộp chuỗi theo yêu cầu: Thành phố - Xã - Địa chỉ cụ thể nơi nhận
        const fullShippingAddress = `${selectedCity.name} - ${selectedWard.name} - ${form.specificAddress}`;

        const payload = {
            shipping_address: fullShippingAddress,
            receiver_name: form.full_name,
            phone: form.phone,
            note: form.notes,
            payment_method: payMethod === "cod" ? "COD" : payMethod.toUpperCase(),
            items: cartItems.map((item) => ({
                product_id: item?.product?.id ?? item?.product_id,
                quantity: item?.quantity ?? item?.qty ?? 1,
            })),
        };

        try {
            setIsSubmitting(true);
            await checkoutCart(payload);
            message.success("Đặt hàng thành công!");
            navigate("/success");
        } catch (error) {
            message.error(
                error?.response?.data?.message ||
                error?.message ||
                "Đặt hàng thất bại, vui lòng thử lại"
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="magic-page min-h-screen">
            <Header />
            <PageBanner eyebrow="Bước cuối" title="Đặt" highlight="hàng" subtitle="Cho cú đưa thư biết nơi cần giao đồ." />

            <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-14 items-start">
                    {/* KHU VỰC ĐIỀN THÔNG TIN */}
                    <section className="magic-card p-6 md:p-8">
                        <h2 className="font-display text-2xl font-semibold text-[var(--cream)] mb-6">Thông tin giao hàng</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <BillingField
                                label="Họ và tên người nhận"
                                required
                                name="full_name"
                                value={form.full_name}
                                onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))}
                            />
                            <BillingField
                                label="Số điện thoại"
                                required
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                            />
                            <SelectField
                                label="Tỉnh/Thành phố"
                                required
                                name="city"
                                options={cities}
                                value={selectedCity.id}
                                onChange={handleCityChange}
                            />
                            <SelectField
                                label="Xã/Phường"
                                required
                                name="ward"
                                options={wards}
                                value={selectedWard.id}
                                onChange={handleWardChange}
                            />
                            <div className="md:col-span-2">
                                <BillingField
                                    label="Địa chỉ cụ thể (số nhà, đường...)"
                                    required
                                    name="specificAddress"
                                    placeholder="Ví dụ: Số 123, Đường Lê Lợi"
                                    value={form.specificAddress}
                                    onChange={(e) => setForm((prev) => ({ ...prev, specificAddress: e.target.value }))}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <BillingField
                                    label="Ghi chú"
                                    multiline
                                    name="notes"
                                    value={form.notes}
                                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                                />
                            </div>
                        </div>
                    </section>

                    {/* KHU VỰC TỔNG KẾT ĐƠN HÀNG */}
                    <aside className="magic-card p-6 md:p-7 lg:sticky lg:top-[96px]">
                        <h2 className="font-display text-2xl font-semibold text-[var(--cream)] mb-3">Đơn hàng của bạn</h2>
                        <div className="flex flex-col divide-y divide-[var(--gold)]/10 mb-4 max-h-[320px] overflow-y-auto pr-1">
                            {cartItems.map((item) => {
                                const product = item?.product ?? {};
                                const name = product?.name ?? item?.name ?? "Sản phẩm";
                                const quantity = Number(item?.quantity ?? item?.qty ?? 0);
                                const priceValue = (Number(item?.price ?? product?.price ?? 0) * quantity) || 0;

                                return (
                                    <OrderItem
                                        key={item.id}
                                        image={product?.product_img || product?.image || imgFallback}
                                        name={name}
                                        quantity={quantity}
                                        price={formatCurrency(priceValue)}
                                    />
                                );
                            })}
                        </div>

                        <div className="flex items-center justify-between py-3 border-t border-[var(--gold)]/15">
                            <span className="text-[var(--cream-muted)]">Tạm tính</span>
                            <span className="text-[var(--cream)]">{formatCurrency(subTotal)}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-t border-[var(--gold)]/15">
                            <span className="text-[var(--cream-muted)]">Phí vận chuyển</span>
                            <span className="text-[#a7cf92]">Miễn phí</span>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-[var(--gold)]/15">
                            <span className="text-[var(--cream)]">Tổng tiền</span>
                            <span className="font-display text-3xl text-[var(--gold-bright)]">{formatCurrency(subTotal)}</span>
                        </div>

                        <p className="magic-label mt-7 mb-3">Phương thức thanh toán</p>
                        <label
                            className={`flex items-center gap-3 p-4 cursor-pointer border transition-colors ${
                                payMethod === "cod" ? "border-[var(--gold)]/70 bg-[var(--gold)]/5" : "border-[var(--gold)]/20"
                            }`}
                        >
                            <input
                                type="radio"
                                name="payment"
                                value="cod"
                                checked={payMethod === "cod"}
                                onChange={() => setPayMethod("cod")}
                                className="w-[18px] h-[18px] accent-[#c9a25a]"
                            />
                            <Truck size={18} className="text-[var(--gold)]" />
                            <span className="text-[var(--cream)]">Thanh toán khi nhận hàng</span>
                        </label>

                        <button
                            type="button"
                            onClick={handlePlaceOrder}
                            disabled={isSubmitting}
                            className="btn-gold w-full justify-center mt-7 cursor-pointer"
                        >
                            {isSubmitting ? "Đang xử lý..." : "Đặt hàng"}
                        </button>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}
