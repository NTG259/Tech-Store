import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { message } from "antd";
import { loginAPI } from "../../service/auth/api";
import { setCredentials } from "../../service/auth/authSlice";
import { setAuthToStorage } from "../../service/auth/storage";

import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import AuthScene from "../../layout/client/magic/AuthScene";
import { refreshTokenAPI } from "../../service/auth/api";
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

const Login = () => {
    const [form, setForm] = useState({ username: "", password: "" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

    const handleLogin = async (e) => {
        e?.preventDefault();
        // Kiểm tra validation cơ bản trước khi gọi API
        if (!form.username || !form.password) {
            message.warning("Please enter your email and password!");
            return;
        }

        try {
            const response = await loginAPI(form);
            
            // 1. Lấy token từ cục data trả về
            const access_token = response.data.access_token;
            const user = response.data.user;

            // 2. Lưu vào Redux + LocalStorage
            dispatch(setCredentials({ user, access_token }));
            setAuthToStorage({ user, access_token });

            try {
                const refreshRes = await refreshTokenAPI();   
                console.log("Kết quả refresh token:", refreshRes);
            } catch (e) {
                console.log("Gọi refresh token lỗi:", e);
            }
          
            // Thông báo đăng nhập thành công
            message.success("Signed in!");

            // 3. Chuyển trang
            if (user?.role === "ADMIN") navigate("/dashboard");
            else navigate("/");

        } catch (error) {
            console.log("Lỗi đăng nhập:", error);
            
            const errorPayload = error.response?.data || error;

            // 2. THAY THẾ ALERT BẰNG MESSAGE.ERROR
            if (errorPayload && errorPayload.errors === "USER_DISABLED") {
                message.error(errorPayload.message || "Your account has been locked!");
            } else {
                message.error(errorPayload?.message || "Sign-in failed! Please check your details.");
            }
        }
    }

    return (
        <div className="magic-page min-h-screen flex flex-col">
            <Header />
            <AuthScene
                eyebrow="Welcome back"
                title="Sign"
                highlight="in"
                subtitle="The shop door is open, just waiting for you to step inside."
                quote="“The magic starts the moment you come back.”"
            >
                <form onSubmit={handleLogin} className="flex flex-col gap-6" noValidate>
                    <AuthInput id="login-email" label="Email" value={form.username} onChange={set("username")} autoComplete="username" />
                    <AuthInput id="login-password" label="Password" type="password" value={form.password} onChange={set("password")} autoComplete="current-password" />

                    <button type="submit" className="btn-gold w-full justify-center mt-4 cursor-pointer">
                        Sign in
                    </button>
                    <p className="text-center text-[var(--cream-muted)]">
                        No account yet?{" "}
                        <Link to="/register" className="magic-focus text-[var(--gold-bright)] hover:underline underline-offset-4">
                            Create one
                        </Link>
                    </p>
                </form>
            </AuthScene>
            <Footer />
        </div>
    );
}

export default Login;
