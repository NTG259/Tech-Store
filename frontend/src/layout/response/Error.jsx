import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";
import Header from "../client/Header";
import Footer from "../client/Footer";
import MessageScene from "../client/magic/MessageScene";
import "../client/magic/magic.css";

const Error = ({ message }) => {
    const location = useLocation();
    const stateMessage = location?.state?.message;
    const detail = message || stateMessage || "Something went wrong. Please try again.";

    return (
        <div className="magic-page min-h-screen flex flex-col">
            <Header />
            <MessageScene
                icon={
                    <span className="w-24 h-24 rounded-full border border-[#d9735e]/60 flex items-center justify-center text-[#f0a48f] shadow-[0_0_40px_rgba(217,115,94,0.3)]">
                        <Compass size={44} strokeWidth={1.2} />
                    </span>
                }
                eyebrow="Lost your way"
                title="A spell went wrong"
                actions={
                    <>
                        <Link to="/" className="btn-ghost">Back to home</Link>
                        <Link to="/products" className="btn-gold">
                            Continue shopping <ArrowRight size={18} />
                        </Link>
                    </>
                }
            >
                <p>{detail}</p>
            </MessageScene>
            <Footer />
        </div>
    );
};

export default Error;
