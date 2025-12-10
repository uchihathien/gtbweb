// app/products/page.tsx - Products page with White/Blue Theme
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, formatPrice } from "@/lib/products-api";
import { getCategoryTree } from "@/lib/categories-api";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import type { ProductDto, CategoryDto } from "@/lib/types";

export default function ProductsPage() {

    const [products, setProducts] = useState<ProductDto[]>([]);
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [minPrice, setMinPrice] = useState<string>("");
    const [maxPrice, setMaxPrice] = useState<string>("");

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchKeyword(searchInput);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        loadProducts();
    }, [selectedCategory, searchKeyword]);

    async function loadCategories() {
        try {
            const data = await getCategoryTree();
            setCategories(data);
        } catch (err) {
            console.error("Failed to load categories:", err);
        }
    }

    async function loadProducts() {
        try {
            setLoading(true);
            setError(null);
            const data = await getProducts(selectedCategory || undefined, searchKeyword || undefined);
            setProducts(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Không thể tải danh sách sản phẩm");
        } finally {
            setLoading(false);
        }
    }

    function flatCategories(cats: CategoryDto[]): CategoryDto[] {
        let result: CategoryDto[] = [];
        for (const cat of cats) {
            result.push(cat);
            if (cat.children) {
                result = result.concat(flatCategories(cat.children));
            }
        }
        return result;
    }

    const flatCats = flatCategories(categories);

    const filteredProducts = products.filter(p => {
        const price = p.basePrice;
        const min = minPrice ? parseFloat(minPrice) : 0;
        const max = maxPrice ? parseFloat(maxPrice) : Infinity;
        return price >= min && price <= max;
    });

    const hasFilters = selectedCategory || searchKeyword || minPrice || maxPrice;

    function clearAllFilters() {
        setSelectedCategory(null);
        setSearchKeyword("");
        setSearchInput("");
        setMinPrice("");
        setMaxPrice("");
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />

            {/* Search Bar */}
            <div className="bg-white border-b border-slate-200 py-4">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="relative">
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Tìm kiếm sản phẩm..."
                            className="w-full px-4 py-3 pl-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        {searchInput && (
                            <button onClick={() => setSearchInput("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                ✕
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">

                {/* Filters */}
                <div className="mb-8 space-y-4">
                    {/* Category Filter */}
                    {flatCats.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === null
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
                                    }`}
                            >
                                Tất cả
                            </button>
                            {flatCats.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat.id
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Active Filters */}
                    {hasFilters && (
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-500">Đang lọc:</span>
                            {selectedCategory && (
                                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                                    📂 {flatCats.find(c => c.id === selectedCategory)?.name}
                                </span>
                            )}
                            {searchKeyword && (
                                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-medium">
                                    🔍 "{searchKeyword}"
                                </span>
                            )}
                            <button onClick={clearAllFilters} className="text-red-500 hover:text-red-700 font-medium ml-2">
                                Xóa bộ lọc
                            </button>
                        </div>
                    )}
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <div className="animate-spin h-12 w-12 rounded-full border-4 border-slate-200 border-t-blue-600 mx-auto mb-4" />
                            <p className="text-slate-500">Đang tải sản phẩm...</p>
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && !loading && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                        <p className="text-red-600 mb-4">{error}</p>
                        <button onClick={loadProducts} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium">
                            Thử lại
                        </button>
                    </div>
                )}

                {/* Products Grid */}
                {!loading && !error && (
                    <>
                        {filteredProducts.length > 0 ? (
                            <>
                                <div className="mb-4 text-sm text-slate-500">
                                    Tìm thấy <span className="font-semibold text-slate-700">{filteredProducts.length}</span> sản phẩm
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
                                <div className="text-6xl mb-4">📦</div>
                                <h3 className="text-xl font-semibold text-slate-700 mb-2">Không tìm thấy sản phẩm</h3>
                                <p className="text-slate-500 mb-4">Thử thay đổi từ khóa tìm kiếm</p>
                                {hasFilters && (
                                    <button onClick={clearAllFilters} className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700">
                                        Xóa bộ lọc
                                    </button>
                                )}
                            </div>
                        )}
                    </>
                )}
            </main>

            <Footer />
        </div>

    );
}

// Product Card Component with TierPrice display
function ProductCard({ product }: { product: ProductDto }) {
    const inStock = product.stockQuantity === undefined || product.stockQuantity > 0;
    const hasTierPrices = product.tierPrices && product.tierPrices.length > 0;
    const lowestTierPrice = hasTierPrices
        ? Math.min(...product.tierPrices!.map(t => t.unitPrice))
        : null;

    return (
        <Link
            href={`/products/${product.id}`}
            className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all"
        >
            {/* Image */}
            <div className="aspect-square bg-slate-100 relative overflow-hidden">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-16 h-16 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                )}
                {!inStock && (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                        <span className="px-3 py-1 rounded-full bg-red-500 text-white text-sm font-medium">
                            Hết hàng
                        </span>
                    </div>
                )}
                {hasTierPrices && (
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-green-500 text-white text-xs font-medium">
                        Giá sỉ
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="p-4">
                {product.categoryName && (
                    <p className="text-xs text-blue-600 font-medium mb-1">{product.categoryName}</p>
                )}
                <h3 className="text-base font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-blue-600">
                        {formatPrice(product.basePrice)}
                    </span>
                    {product.unit && (
                        <span className="text-xs text-slate-500">/{product.unit}</span>
                    )}
                </div>

                {/* Tier Prices Preview */}
                {hasTierPrices && lowestTierPrice && (
                    <div className="mt-2 pt-2 border-t border-slate-100">
                        <p className="text-xs text-green-600 font-medium">
                            💰 Giá sỉ từ {formatPrice(lowestTierPrice)}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                            {product.tierPrices!.length} mức giá theo số lượng
                        </p>
                    </div>
                )}
            </div>
        </Link>
    );
}
