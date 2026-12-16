import React, { useState, useEffect } from "react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import PageBanner from "../../layout/client/magic/PageBanner";
import Pagination from "../../layout/client/Pagination";
import { Link } from "react-router-dom";
import { ScrollText } from "lucide-react";
import { fetchAllOrdersAPI } from "../../service/order/api";
import OrderCard from "./OrderCard";
import "../../layout/client/magic/magic.css";

function SidebarFilter({ appliedStatus, onApplyFilter }) {
  const statuses = [
    { label: "Tất cả", value: "" },
    { label: "Đang chờ", value: "PENDING" },
    { label: "Đang giao", value: "SHIPPING" },
    { label: "Đã giao", value: "DELIVERED" },
    { label: "Đã xác nhận", value: "CONFIRMED" },
    { label: "Đã hủy", value: "CANCELLED" }
  ];

  return (
    <div className="magic-card p-6">
      <h3 className="magic-label mb-5">Trạng thái</h3>
      <div className="flex flex-row flex-wrap md:flex-col gap-x-6 gap-y-4">
        {statuses.map((s) => {
          const isActive = appliedStatus === s.value;
          return (
            <label key={s.value} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="orderStatus"
                value={s.value}
                checked={isActive}
                onChange={(e) => onApplyFilter(e.target.value)}
                className="w-[18px] h-[18px] accent-[#c9a25a] cursor-pointer"
              />
              <span className={`transition-colors group-hover:text-[var(--gold-bright)] ${isActive ? "text-[var(--gold-bright)]" : "text-[var(--cream-muted)]"}`}>
                {s.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // State quản lý status đang được lọc để gọi API
  const [currentStatus, setCurrentStatus] = useState("");
  const pageSize = 5;

  // Tự động fetch lại khi currentPage hoặc currentStatus thay đổi
  useEffect(() => {
    fetchOrders(currentPage, pageSize, currentStatus);
  }, [currentPage, currentStatus]);

  const fetchOrders = async (page, size, statusFilter) => {
    setIsLoading(true);
    try {
      const response = await fetchAllOrdersAPI(page, size, statusFilter);

      let apiData = [];
      let apiTotalPages = 1;

      if (response && response.meta && response.data) {
        apiData = response.data;
        apiTotalPages = response.meta.total_pages;
      } else if (response && response.data && response.data.data) {
        apiData = response.data.data;
        apiTotalPages = response.data.meta.total_pages;
      }

      if (Array.isArray(apiData)) {
        setTotalPages(apiTotalPages);

        const formattedOrders = apiData.map(order => {
          return {
            id: order.id,
            orderNumber: order.id,
            datePlaced: order.created_at
              ? new Date(order.created_at).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
              : "N/A",
            total: order.total_amount
              ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total_amount)
              : "0 ₫",
            status: order.status,
            products: Array.isArray(order.items) ? order.items.map(item => ({
              image: item.product_img || "https://placehold.co/160x160/17100b/b8a98a/png?text=%E2%9C%A6",
              name: item.product_name || "Sản phẩm không xác định",
              price: item.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price) : "0 ₫",
              description: item.description || "Chưa có mô tả.",
            })) : []
          };
        });

        setOrders(formattedOrders);
      } else {
        console.warn("Dữ liệu không phải là mảng, vui lòng kiểm tra lại API.");
        setOrders([]);
      }
    } catch (error) {
      console.error("Lỗi khi fetch đơn hàng:", error);
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyFilter = (status) => {
    setCurrentStatus(status);
    setCurrentPage(1); // Trở về trang 1 khi chuyển tab
  };

  return (
    <div className="magic-page min-h-screen flex flex-col">
      <Header />
      <PageBanner eyebrow="Sổ ghi chép của tiệm" title="Đơn" highlight="hàng" />

      <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24 w-full flex-1">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="w-full md:w-[230px] shrink-0 md:sticky md:top-[96px] self-start">
            <SidebarFilter appliedStatus={currentStatus} onApplyFilter={handleApplyFilter} />
          </div>

          <div className="flex-1 min-w-0 flex flex-col">
            {isLoading ? (
              <div className="py-20 text-center text-[var(--cream-muted)] italic">Đang lật sổ...</div>
            ) : orders.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center gap-4 border border-[var(--gold)]/15">
                <ScrollText size={48} strokeWidth={1} className="text-[var(--gold)]" />
                <p className="font-display text-2xl text-[var(--cream)]">Chưa có đơn hàng nào</p>
                <Link to="/products" className="btn-ghost mt-2">Ghé kho đồ</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-8">
                {orders.map((order) => (
                  <OrderCard
                    key={order.id}
                    {...order}
                    onUpdateSuccess={() => fetchOrders(currentPage, pageSize, currentStatus)}
                  />
                ))}
              </div>
            )}

            {!isLoading && totalPages > 0 && (
              <Pagination current={currentPage} total={totalPages} onChange={setCurrentPage} />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderHistory;
