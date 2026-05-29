import { Link } from "react-router-dom";
import { Search, ShoppingBag, ShoppingCart, Menu } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useDispatch } from "react-redux";
import { useState, useEffect, type ChangeEvent } from "react";

import {
  fetchProducts,
  fetchProductsByTitle,
} from "../../redux/productSlice";
import useDebounce from "../../hooks/useDebounce";


export default function Header() {
  const { totalItems, openCart } = useCart();

  const dispatch = useDispatch<any>();

  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    if (debouncedSearch.trim() === "") {
      dispatch(fetchProducts({limit: 100, offset: 0}));
    } else {
      dispatch(fetchProductsByTitle(debouncedSearch));
    }
  }, [debouncedSearch, dispatch]);



  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">
          
         
          <button
      
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 shrink-0"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-semibold text-gray-900 hidden sm:block">
              ShopEase
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 shrink-0 ms-6">
            <Link
              to="/"
              className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
            >
              Home
            </Link>

            <button className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors">
              Categories
            </button>

            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              About
            </Link>

            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center flex-1 min-w-0">
            <div className="relative w-full ms-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

              <input
                type="search"
                value={search}
                onChange={handleSearch}
                placeholder="Search products"
                className="w-full pl-10 pr-12 py-2 border text-gray-600 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <button
            onClick={openCart}
            className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors shrink-0 ml-auto lg:ml-0"
          >
            <ShoppingCart className="w-6 h-6" />

            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs font-medium rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}