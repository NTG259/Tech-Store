import { useEffect } from "react";

/** Thêm class is-visible cho mọi phần tử [data-reveal] bên trong ref khi chúng cuộn vào màn hình. */
export default function useReveal(ref) {
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const targets = root.querySelectorAll("[data-reveal]");

        if (!("IntersectionObserver" in window)) {
            targets.forEach((t) => t.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );
        targets.forEach((t) => observer.observe(t));
        return () => observer.disconnect();
    }, [ref]);
}
