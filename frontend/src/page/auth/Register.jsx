import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { message } from "antd";
import { registerAPI } from "../../service/auth/api";

import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import AuthScene from "../../layout/client/magic/AuthScene";
import "../../layout/client/magic/magic.css";

function AuthInput({ id, label, type = "text", value, onChange, autoComplete }) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="magic-label">{label}</label>
            <input
                id={id}
                type={type}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                autoComplete={autoComplete}
                className="magic-input h-[50px]"
            />
        </div>
    );
}

const Register = () => {
    const [form, setForm] = useState({ full_name: "", email: "", password: "" });
    const [isLoading, setIsLoading] = useState(false); // Thêm state loading
    const navigate = useNavigate(); // Hook dùng để chuyển hướng trang

    const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

    // Hàm xử lý gọi API đăng ký
    const handleRegister = async (e) => {
        e?.preventDefault();
        // Validate cơ bản
        if (!form.full_name || !form.email || !form.password) {
            message.warning("Please fill in every field!");
            return;
        }

        try {
            setIsLoading(true);
            
            // Gọi API
            await registerAPI(form);
            
            // Thông báo thành công
            message.success("Account created! Please sign in.");
            
            // Đưa về trang login
            navigate("/login");

        } catch (error) {
            console.error("Lỗi đăng ký:", error);
            // Bắt lỗi từ backend trả về (nếu email đã tồn tại, v.v.)
            const errMsg = error?.response?.data?.message || error?.message || "Sign-up failed. Please try again!";
            message.error(errMsg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="magic-page min-h-screen flex flex-col">
            <Header />
            <AuthScene
                eyebrow="Your acceptance letter"
                title="Create an"
                highlight="account"
                subtitle="Sign the shop ledger to start shopping."
                quote="“Every witch and wizard begins with a name.”"
            >
                <form onSubmit={handleRegister} className="flex flex-col gap-6" noValidate>
                    <AuthInput id="register-name" label="Full name" value={form.full_name} onChange={set("full_name")} autoComplete="name" />
                    <AuthInput id="register-email" label="Email" type="email" value={form.email} onChange={set("email")} autoComplete="email" />
                    <AuthInput id="register-password" label="Password" type="password" value={form.password} onChange={set("password")} autoComplete="new-password" />

                    <button type="submit" disabled={isLoading} className="btn-gold w-full justify-center mt-4 cursor-pointer">
                        {isLoading ? "Creating account..." : "Create account"}
                    </button>
                    <p className="text-center text-[var(--cream-muted)]">
                        Already have an account?{" "}
                        <Link to="/login" className="magic-focus text-[var(--gold-bright)] hover:underline underline-offset-4">
                            Sign in
                        </Link>
                    </p>
                </form>
            </AuthScene>
            <Footer />
        </div>
    );
}

export default Register;
