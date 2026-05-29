import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Filter,
  Share2,
  SlidersHorizontal,
  ChevronDown,
  X,
} from "lucide-react";

import { fetchProducts } from "../../redux/productSlice";
import Sidebar from "../../components/common/Sidebar";
import ProductCard from "../../components/product/ProductCard";
import Pagination from "../../components/product/Pagination";

export default function ProductsPage() {
  const dispatch = useDispatch<any>();

  const { items, loading, error } = useSelector((state: any) => state.products);

  const [priceRange, setPriceRange] = useState<number[]>([10, 500]);

  const [sortBy, setSortBy] = useState<string>("popularity");

  const [currentPage, setCurrentPage] = useState<number>(1);

  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  const productsPerPage = 8;

  useEffect(() => {
    dispatch(
      fetchProducts({
        limit: 100,
        offset: 0,
      }),
    );
  }, [dispatch]);

  const sortedProducts = [...items].sort((a: any, b: any) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "price-high":
        return b.price - a.price;

      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleShare = async () => {
    const shareData = {
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);

        alert("Link copied");
      }
    } catch (error) {
      console.log("Share failed", error);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex gap-8">
          <Sidebar
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            setCurrentPage={setCurrentPage}
            isMobile={false}
            setSortBy={setSortBy}
          />

          <main className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Discover Our Products
              </h1>

              <p className="text-gray-500 text-sm">
                Find the best products at the best prices
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filter
                </button>

                <button className="hidden lg:flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setSortBy(e.target.value)
                    }
                    className="appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="popularity">Sort by: Featured</option>

                    <option value="price-low">Price: Low to High</option>

                    <option value="price-high">Price: High to Low</option>
                  </select>

                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <span className="text-sm text-gray-500 hidden sm:inline">
                  Showing {currentProducts.length} products
                </span>
              </div>

              <button
                onClick={handleShare}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {loading && (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {!loading && (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
                {currentProducts.length > 0 ? (
                  currentProducts.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <p className="text-gray-500">No products found</p>
                )}
              </div>
            )}

            {!loading && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Drawer */}
      {showMobileFilters && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setShowMobileFilters(false)}
          />

          <div className="fixed inset-y-0 left-0 w-80 bg-white z-50 lg:hidden overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-600">Filters</h2>

              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4">
              <Sidebar
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                setCurrentPage={setCurrentPage}
                isMobile={true}
              />

              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full mt-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
