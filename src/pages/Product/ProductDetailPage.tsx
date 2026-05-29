import  { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Truck,
  RotateCcw,
  Shield,
  Check,
  Minus,
  Plus,
  Share2,
} from "lucide-react";
import { fetchProductById } from "../../redux/productSlice";
import { useCart } from "../../context/CartContext";
import Swal from "sweetalert2";

export default function ProductDetailPage() {
  const { id } = useParams();

  const dispatch = useDispatch<any>();

  const { addToCart } = useCart();

  const { selectedProduct, selectedProductLoading, error } = useSelector(
    (state: any) => state.products,
  );

  const [selectedImage, setSelectedImage] = useState<number>(0);

  const [quantity, setQuantity] = useState<number>(1);

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(Number(id)));
    }
  }, [dispatch, id]);

  const product = selectedProduct;

  if (selectedProductLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No product found</p>
      </div>
    );
  }

  const thumbnails = product.images || [];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: thumbnails[selectedImage],
      quantity: quantity,
      title: "",
    });

    Swal.fire({
      title: "Added to Cart",
      text: "Product has been added to your cart successfully.",
      icon: "success",
    });

    navigate("/");

    setQuantity(1);
  };

  const handleShare = async () => {
    const shareData = {
      title: product.title,
      text: product.description,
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden">
              <img
                src={thumbnails[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover"
              />

              <button
                onClick={() =>
                  setSelectedImage((prev) =>
                    prev === 0 ? thumbnails.length - 1 : prev - 1,
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-gray-600 hover:bg-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() =>
                  setSelectedImage((prev) =>
                    prev === thumbnails.length - 1 ? 0 : prev + 1,
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-gray-600 hover:bg-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-3 justify-center">
              {thumbnails.map((thumb: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={thumb}
                    alt="thumb-img"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              {thumbnails.map((_: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-2 h-2 rounded-full ${
                    selectedImage === index ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">
                {product.category?.name}
              </span>

              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Heart className="w-5 h-5" />
                </button>

                <button
                  onClick={handleShare}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              {product.title}
            </h1>

            <div className="mb-5">
              <span className="text-3xl font-bold text-gray-900">
                ${product.price}
              </span>
            </div>

            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mb-6">
              <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                <Check className="w-4 h-4" />
                In Stock
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="w-12 text-center font-medium text-gray-600">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add To Cart
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-200 mb-6">
              <div className="flex flex-col items-center text-center">
                <Truck className="w-6 h-6 text-gray-600 mb-2" />

                <span className="text-sm font-medium text-gray-900">
                  Free Shipping
                </span>

                <span className="text-xs text-gray-500">
                  On orders over $50
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <RotateCcw className="w-6 h-6 text-gray-600 mb-2" />

                <span className="text-sm font-medium text-gray-900">
                  30-Day Returns
                </span>

                <span className="text-xs text-gray-500">
                  Money back guarantee
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <Shield className="w-6 h-6 text-gray-600 mb-2" />

                <span className="text-sm font-medium text-gray-900">
                  Secure Payment
                </span>

                <span className="text-xs text-gray-500">
                  100% secure checkout
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Product Description
              </h2>

              <p className="text-gray-600 text-sm">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
