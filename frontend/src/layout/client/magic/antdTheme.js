import { theme } from "antd";

// Theme tối của antd cho các component nằm trong trang khách hàng (dropdown, upload, xem ảnh, ...)
// Popup của antd render ra ngoài cây DOM nên phải bọc ConfigProvider với theme này.
const magicAntdTheme = {
    algorithm: theme.darkAlgorithm,
    token: {
        colorBgElevated: "#17100b",
        colorBgContainer: "#0c0806",
        colorText: "#efe3c8",
        colorTextSecondary: "#b8a98a",
        colorBorder: "rgba(201, 162, 90, 0.35)",
        colorPrimary: "#c9a25a",
        controlItemBgHover: "rgba(201, 162, 90, 0.12)",
        borderRadius: 2,
        borderRadiusLG: 4,
        fontFamily: '"EB Garamond", Georgia, serif',
        fontSize: 15,
        boxShadowSecondary: "0 0 0 1px rgba(201, 162, 90, 0.25), 0 18px 40px -12px rgba(0, 0, 0, 0.8)",
    },
};

export default magicAntdTheme;
