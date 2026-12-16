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
                <option value="" disabled>-- Select {label.toLowerCase()} --</option>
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
                message.error("Could not load your cart for checkout");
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
            message.error("Please fill in all delivery details (name, phone, province/city, ward, street address)");
            return;
        }

        if (!cartItems.length) {
            message.error("Your cart is empty, nothing to order");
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
            message.success("Order placed!");
            navigate("/success");
        } catch (error) {
            message.error(
                error?.response?.data?.message ||
                error?.message ||
                "Could not place your order, please try again"
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="magic-page min-h-screen">
            <Header />
            <PageBanner eyebrow="Final step" title="Check" highlight="out" subtitle="Tell the owl where to deliver your order." />

            <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-14 items-start">
                    {/* KHU VỰC ĐIỀN THÔNG TIN */}
                    <section className="magic-card p-6 md:p-8">
                        <h2 className="font-display text-2xl font-semibold text-[var(--cream)] mb-6">Delivery details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <BillingField
                                label="Recipient's full name"
                                required
                                name="full_name"
                                value={form.full_name}
                                onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))}
                            />
                            <BillingField
                                label="Phone number"
                                required
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                            />
                            <SelectField
                                label="Province/City"
                                required
                                name="city"
                                options={cities}
                                value={selectedCity.id}
                                onChange={handleCityChange}
                            />
                            <SelectField
                                label="Ward"
                                required
                                name="ward"
                                options={wards}
                                value={selectedWard.id}
                                onChange={handleWardChange}
                            />
                            <div className="md:col-span-2">
                                <BillingField
                                    label="Street address (house number, street...)"
                                    required
                                    name="specificAddress"
                                    placeholder="e.g. 123 Le Loi Street"
                                    value={form.specificAddress}
                                    onChange={(e) => setForm((prev) => ({ ...prev, specificAddress: e.target.value }))}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <BillingField
                                    label="Notes"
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
                        <h2 className="font-display text-2xl font-semibold text-[var(--cream)] mb-3">Your order</h2>
                        <div className="flex flex-col divide-y divide-[var(--gold)]/10 mb-4 max-h-[320px] overflow-y-auto pr-1">
                            {cartItems.map((item) => {
                                const product = item?.product ?? {};
                                const name = product?.name ?? item?.name ?? "Item";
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
                            <span className="text-[var(--cream-muted)]">Subtotal</span>
                            <span className="text-[var(--cream)]">{formatCurrency(subTotal)}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-t border-[var(--gold)]/15">
                            <span className="text-[var(--cream-muted)]">Shipping</span>
                            <span className="text-[#a7cf92]">Free</span>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-[var(--gold)]/15">
                            <span className="text-[var(--cream)]">Total</span>
                            <span className="font-display text-3xl text-[var(--gold-bright)]">{formatCurrency(subTotal)}</span>
                        </div>

                        <p className="magic-label mt-7 mb-3">Payment method</p>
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
                            <span className="text-[var(--cream)]">Cash on delivery</span>
                        </label>

                        <button
                            type="button"
                            onClick={handlePlaceOrder}
                            disabled={isSubmitting}
                            className="btn-gold w-full justify-center mt-7 cursor-pointer"
                        >
                            {isSubmitting ? "Processing..." : "Place order"}
                        </button>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}
