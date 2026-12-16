import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import MessageScene from "../client/magic/MessageScene";
import "../client/magic/magic.css";

const Success = () => {
    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    return (
        <div className="magic-page min-h-screen flex flex-col">
            <Header />
            <MessageScene
                withOwl
                icon={
                    <span className="w-24 h-24 rounded-full border border-[var(--gold)]/70 flex items-center justify-center text-[var(--gold-bright)] shadow-[0_0_40px_rgba(232,194,119,0.35)]">
                        <Check size={46} strokeWidth={1.4} />
                    </span>
                }
                eyebrow="Đặt hàng thành công"
                title="Cú đưa thư đã cất cánh!"
                actions={
                    <>
                        <Link to="/orders" className="btn-ghost">Xem đơn hàng</Link>
                        <Link to="/products" className="btn-gold">
                            Tiếp tục mua sắm <ArrowRight size={18} />
                        </Link>
                    </>
                }
            >
                <p>Đơn hàng của bạn đã được ghi vào sổ của tiệm. Cảm ơn bạn đã ghé Hẻm Xéo!</p>
            </MessageScene>
            <Footer />
        </div>
    );
};

export default Success;
