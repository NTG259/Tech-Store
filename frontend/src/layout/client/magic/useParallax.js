import { useEffect } from "react";

/**
 * Gán biến CSS --scroll (số px phần tử đã cuộn qua mép trên màn hình) lên phần tử ref.
 * Các lớp con dùng layerStyle(speed) để dịch theo biến này, nên không phải render lại React khi cuộn.
 * Người dùng bật "giảm chuyển động" thì giữ nguyên --scroll = 0.
 */
export default function useParallax(ref) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        const update = () => {
            frame = 0;
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            el.style.setProperty("--scroll", String(Math.round(-rect.top)));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [ref]);
}

/** speed > 0: lớp trôi chậm hơn trang (ở xa). speed < 0: lớp trôi nhanh hơn trang (ở gần). */
export const layerStyle = (speed) => ({
    transform: `translate3d(0, calc(var(--scroll, 0) * ${speed}px), 0)`,
});
