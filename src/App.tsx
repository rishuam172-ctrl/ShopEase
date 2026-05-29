import { Routes, Route } from "react-router-dom";
import CartSidebar from "./components/cart/CartSidebar";
import { CartProvider } from "./context/CartContext.tsx";
import ProductsPage from "./pages/Product/Products";
import ProductDetailPage from "./pages/Product/ProductDetailPage";
import Layout from "./pages/Layout";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ProductsPage />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
          </Route>
        </Routes>

        <CartSidebar />
      </div>
    </CartProvider>
  );
}

export default App;
