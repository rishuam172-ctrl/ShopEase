import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
  images?: string[];
  category?: {
    name: string;
  };
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      
      <div className="relative aspect-square bg-gray-50">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
          <Heart className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="p-4">
        <span className="text-xs text-gray-500 mb-1 block">
          {product.category?.name}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">
            ${product.price}
          </span>
        </div>
      </div>
    </div>
  );
}