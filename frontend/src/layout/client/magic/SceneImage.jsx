import React from "react";
import { layerStyle } from "./useParallax";

/**
 * Ảnh chụp thật làm nền cho banner / khung cảnh: phủ kín khung, làm tối để chữ màu kem dễ đọc.
 * speed khác 0 thì ảnh trôi parallax (khung cha phải gọi useParallax).
 * extend kéo dài ảnh lên trên và xuống dưới, dùng khi khung đi vào từ dưới màn hình.
 */
export default function SceneImage({ src, speed = 0, position = "50% 50%", brightness = 0.55, extend = false, priority = false }) {
    const style = {
        ...(speed ? layerStyle(speed) : {}),
        ...(extend ? { top: "-20%", bottom: "-20%" } : {}),
    };

    return (
        <div className="parallax-layer" style={style} aria-hidden="true">
            <img
                src={src}
                alt=""
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: position, filter: `brightness(${brightness}) saturate(0.85) contrast(1.05)` }}
            />
        </div>
    );
}
