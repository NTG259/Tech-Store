import React, { useState, useEffect } from "react";
import { fetchAllCategoriesAPI } from "../../service/category/api";

const FilterSection = ({ title, isOpen, onToggle, children, hideBorder }) => {
    return (
        <div className={`py-5 ${hideBorder ? "" : "border-b border-[var(--gold)]/15"}`}>
            <button
                type="button"
                className="magic-focus w-full flex items-center justify-between cursor-pointer group"
                onClick={onToggle}
                aria-expanded={isOpen}
            >
                <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] group-hover:text-[var(--gold-bright)] transition-colors">
                    {title}
                </span>
                <svg
                    width="16" height="16" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    className="text-[var(--gold)] transition-transform duration-200"
                >
                    {isOpen ? (
                        <polyline points="18 15 12 9 6 15"></polyline>
                    ) : (
                        <polyline points="9 18 15 12 9 6"></polyline>
                    )}
                </svg>
            </button>
            {isOpen && <div className="mt-4 flex flex-col gap-3">{children}</div>}
        </div>
    );
};

export default function Sidebar({ 
    searchName, onSearchChange, onApplySearch,
    categoryId, onCategoryChange,
    minPrice, maxPrice, onPriceChange, onApplyPrice 
}) {
    const [openSections, setOpenSections] = useState({
        category: true,
        priceRange: true
    });

    const [categories, setCategories] = useState([]);
    const [isLoadingCats, setIsLoadingCats] = useState(false);

    useEffect(() => {
        const loadCategories = async () => {
            setIsLoadingCats(true);
            try {
                const res = await fetchAllCategoriesAPI();
                if (res && res.data) {
                    setCategories(res.data);
                } else if (Array.isArray(res)) {
                    setCategories(res);
                }
            } catch (error) {
                console.error("Lỗi khi tải danh mục:", error);
            } finally {
                setIsLoadingCats(false);
            }
        };

        loadCategories();
    }, []);

    const toggleSection = (sectionName) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionName]: !prev[sectionName]
        }));
    };

    // Hàm xử lý Reload trang
    const handleReloadPage = () => {
        window.location.reload();
    };

    return (
        <aside className="w-full md:w-[240px] shrink-0 flex flex-col self-start md:sticky md:top-[96px] p-6 border border-[var(--gold)]/20 bg-[var(--ink-soft)]">
            
            {/* TÌM KIẾM THEO TÊN */}
            <div className="pb-5 border-b border-[var(--gold)]/15">
                <label htmlFor="product-search" className="block text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-3">
                    Search
                </label>
                <input
                    id="product-search"
                    type="text"
                    placeholder="Search by name..."
                    value={searchName || ""}
                    onChange={(e) => {
                        const val = e.target.value;
                        onSearchChange(val); // Vẫn lưu giá trị đang gõ
                        
                        // Nếu xóa hết chữ -> Reload lại trang như bạn yêu cầu
                        if (val === "") {
                            handleReloadPage();
                        }
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault(); 
                            onApplySearch();    
                        }
                    }}
                    className="w-full px-3 py-2 text-sm bg-[var(--ink)] text-[var(--cream)] placeholder:text-[var(--cream-muted)]/60 border border-[var(--gold)]/30 rounded-sm focus:outline-none focus:border-[var(--gold-bright)] focus:ring-1 focus:ring-[var(--gold-bright)] transition-colors"
                />
            </div>

            {/* DANH MỤC */}
            <FilterSection
                title="Categories"
                isOpen={openSections.category}
                onToggle={() => toggleSection("category")}
            >
                {isLoadingCats ? (
                    <span className="text-sm text-[var(--cream-muted)] italic">Loading categories...</span>
                ) : (
                    <>
                        <label className="flex items-center gap-4 cursor-pointer group">
                            <input
                                type="radio"
                                name="category"
                                value=""
                                checked={!categoryId} 
                                onChange={() => {
                                    onCategoryChange("");
                                    handleReloadPage(); // Bấm 'Tất cả' cũng reload lại trang
                                }}
                                className="w-[18px] h-[18px] accent-[#c9a25a] cursor-pointer"
                            />
                            <span className={`text-[16px] tracking-wide group-hover:text-[var(--gold-bright)] transition-colors ${!categoryId ? "text-[var(--gold-bright)]" : "text-[var(--cream-muted)]"}`}>
                                All
                            </span>
                        </label>

                        {categories.map((cat) => {
                            const val = cat.id;
                            const isChecked = String(categoryId) === String(val);

                            return (
                                <label key={val} className="flex items-center gap-4 cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="category"
                                        value={val}
                                        checked={isChecked}
                                        onChange={(e) => onCategoryChange(e.target.value)}
                                        className="w-[18px] h-[18px] accent-[#c9a25a] cursor-pointer"
                                    />
                                    <span className={`text-[16px] tracking-wide group-hover:text-[var(--gold-bright)] transition-colors ${isChecked ? "text-[var(--gold-bright)]" : "text-[var(--cream-muted)]"}`}>
                                        {cat.name}
                                    </span>
                                </label>
                            );
                        })}
                    </>
                )}
            </FilterSection>

            {/* LỌC THEO KHOẢNG GIÁ */}
            <FilterSection
                title="Price range"
                isOpen={openSections.priceRange}
                onToggle={() => toggleSection("priceRange")}
                hideBorder={true}
            >
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <input
                            type="text" 
                            placeholder="From"
                            value={minPrice || ""}
                            onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '');
                                onPriceChange("min_price", val);
                                // Xóa hết giá cũng có thể gọi Reload ở đây (Tuỳ chọn)
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    onApplyPrice();
                                }
                            }}
                            className="w-full px-2 py-1.5 text-sm bg-[var(--ink)] text-[var(--cream)] placeholder:text-[var(--cream-muted)]/60 border border-[var(--gold)]/30 rounded-sm focus:outline-none focus:border-[var(--gold-bright)] focus:ring-1 focus:ring-[var(--gold-bright)] transition-colors"
                        />
                        <span className="text-[var(--gold)]">–</span>
                        <input
                            type="text" 
                            placeholder="To"
                            value={maxPrice || ""}
                            onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '');
                                onPriceChange("max_price", val);
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    onApplyPrice();
                                }
                            }}
                            className="w-full px-2 py-1.5 text-sm bg-[var(--ink)] text-[var(--cream)] placeholder:text-[var(--cream-muted)]/60 border border-[var(--gold)]/30 rounded-sm focus:outline-none focus:border-[var(--gold-bright)] focus:ring-1 focus:ring-[var(--gold-bright)] transition-colors"
                        />
                    </div>
                    
                    {/* NÚT ÁP DỤNG */}
                    <button
                        type="button" 
                        onClick={onApplyPrice}
                        className="btn-gold w-full justify-center !py-2.5 text-sm mt-2 cursor-pointer"
                    >
                        Apply price
                    </button>
                    
                    {/* NÚT LÀM MỚI (TẶNG THÊM - BẤM VÀO SẼ RELOAD LẠI TRANG) */}
                    <button
                        type="button" 
                        onClick={handleReloadPage}
                        className="btn-ghost w-full justify-center !py-2.5 text-sm cursor-pointer"
                    >
                        Clear filters
                    </button>
                </div>
            </FilterSection>
        </aside>
    );
}