import React, { useState, useEffect, useRef } from "react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import ProductCard from "./ProductCard";
import Sidebar from "../../layout/client/Sidebar";
import Pagination from "../../layout/client/Pagination";
import { fetchAllProductsAPI } from "../../service/product/api";
import { SearchX } from "lucide-react";
import useParallax, { layerStyle } from "../../layout/client/magic/useParallax";
import { NightSky, Moon, Fog, Candle } from "../../layout/client/magic/SceneLayers";
import "../../layout/client/magic/magic.css";

const ITEMS_PER_PAGE = 9;

export default function AllProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [currentPage, setPage] = useState(1);
    const bannerRef = useRef(null);
    useParallax(bannerRef);

    // 1. STATE NHÁP (Lưu giá trị hiển thị trên ô input khi đang gõ - Không gọi API)
    const [searchDraft, setSearchDraft] = useState("");
    const [filtersDraft, setFiltersDraft] = useState({
        category: "",
        min_price: "",
        max_price: ""
    });

    // 2. STATE ÁP DỤNG (Chỉ cập nhật khi ấn Enter hoặc bấm nút - Dùng để gọi API)
    const [appliedSearch, setAppliedSearch] = useState("");
    const [appliedFilters, setAppliedFilters] = useState({
        category: "",
        min_price: "",
        max_price: ""
    });

    const loadProducts = async () => {
        setLoading(true);
        try {
            // Lấy các giá trị từ state APPLIED thay vì state nháp
            const categoryId = appliedFilters.category || undefined;
            const searchName = appliedSearch || undefined;
            const minPrice = appliedFilters.min_price || undefined;
            const maxPrice = appliedFilters.max_price || undefined;

            const res = await fetchAllProductsAPI(
                currentPage,
                ITEMS_PER_PAGE,
                "PUBLISHED",
                categoryId,
                searchName,
                minPrice,
                maxPrice
            );

            if (res && res.data) {
                setProducts(res.data);
                if (res.meta && res.meta.total_items !== undefined) {
                    setTotal(res.meta.total_items);
                }
            }
        } catch (error) {
            console.error("Lỗi khi tải danh sách sản phẩm:", error);
        } finally {
            setLoading(false);
        }
    };

    // Scroll lên top khi lần đầu render
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    // 3. GỌI API: Đã bỏ debounce. Bây giờ API chỉ tự động gọi khi Page hoặc state APPLIED thay đổi
    useEffect(() => {
        loadProducts();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage, appliedSearch, appliedFilters]);

    // --- CÁC HÀM XỬ LÝ SỰ KIỆN TỪ SIDEBAR ---

    // Xử lý khi đang gõ tìm kiếm (Chỉ lưu nháp)
    const handleSearchChange = (value) => {
        setSearchDraft(value);
    };

    // Xử lý khi ấn Enter ở ô tìm kiếm (Cập nhật sang Applied để gọi API)
    const handleSearchSubmit = () => {
        setAppliedSearch(searchDraft);
        setPage(1);
    };

    // Xử lý khi gõ vào ô giá hoặc chọn Danh mục
    const handleFilterChange = (key, value) => {
        setFiltersDraft((prev) => {
            const newFilters = { ...prev, [key]: value };

            // Nếu người dùng bấm chọn Danh Mục (category), ta cho Áp Dụng luôn để tiện UX
            if (key === "category") {
                setAppliedFilters(prevApplied => ({ ...prevApplied, category: value }));
                setPage(1);
            }

            return newFilters;
        });
    };

    // Xử lý khi bấm nút "Áp dụng" ở bộ lọc giá
    const handlePriceSubmit = () => {
        setAppliedFilters(prev => ({
            ...prev,
            min_price: filtersDraft.min_price,
            max_price: filtersDraft.max_price
        }));
        setPage(1);
    };

    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));

    return (
        <div className="magic-page min-h-screen">
            <Header />

            {/* ---------- BANNER ---------- */}
            <section ref={bannerRef} className="relative h-[300px] md:h-[340px] overflow-hidden">
                <div className="parallax-layer" style={layerStyle(0.6)}>
                    <NightSky />
                </div>
                <div className="parallax-layer" style={layerStyle(0.45)}>
                    <Moon className="w-20 h-20 md:w-24 md:h-24 top-[18%] right-[12%]" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.25)}>
                    <Candle style={{ top: "26%", left: "8%" }} delay={0.3} height={40} />
                    <Candle style={{ top: "44%", right: "28%" }} delay={1.4} height={32} className="hidden md:block" />
                </div>
                <div className="parallax-layer" style={layerStyle(0.1)}>
                    <Fog className="bottom-0 h-[45%]" opacity={0.35} />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0c0806]" />

                <div className="relative z-10 h-full max-w-[1170px] mx-auto px-6 flex flex-col justify-center">
                    <h1 className="font-display font-semibold text-5xl md:text-6xl text-[var(--cream)] candle-glow">
                        The <span className="italic text-[var(--gold-bright)]">storeroom</span>
                    </h1>
                    <p className="mt-4 text-lg text-[var(--cream-muted)] italic">
                        {total > 0 ? `${total} ${total === 1 ? "item is" : "items are"} waiting on the shelves.` : "Find the piece that's meant for you."}
                    </p>
                </div>
            </section>

            <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24">
                <div className="flex flex-col md:flex-row gap-10 lg:gap-14">

                    <Sidebar
                        // 1. Phần tìm kiếm tên
                        searchName={searchDraft}
                        onSearchChange={handleSearchChange}
                        onApplySearch={handleSearchSubmit}

                        // 2. Phần danh mục
                        categoryId={filtersDraft.category}
                        onCategoryChange={(val) => handleFilterChange("category", val)}

                        // 3. Phần khoảng giá
                        minPrice={filtersDraft.min_price}
                        maxPrice={filtersDraft.max_price}
                        onPriceChange={handleFilterChange}
                        onApplyPrice={handlePriceSubmit}
                    />
                    <div className="flex-1 min-w-0">
                        <div className={`transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
                                {products.length > 0 ? (
                                    products.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            {...product}
                                        />
                                    ))
                                ) : (
                                    !loading && (
                                        <div className="col-span-full text-center py-24 flex flex-col items-center gap-4 border border-[var(--gold)]/15">
                                            <SearchX size={44} strokeWidth={1} className="text-[var(--gold)]" />
                                            <p className="font-display text-2xl text-[var(--cream)]">This shelf is empty</p>
                                            <p className="text-[var(--cream-muted)] italic">Nothing matches your search. Try changing the filters.</p>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {totalPages > 0 && (
                            <Pagination
                                current={currentPage}
                                total={totalPages}
                                onChange={(page) => {
                                    setPage(page);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            />
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
