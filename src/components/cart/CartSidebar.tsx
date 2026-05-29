import { X, Minus, Plus, Trash2, Truck } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

  if (!isOpen) return null;

  const shipping: number = 0; 

  const total = subtotal + shipping;

  console.log("items in cart", items);

  return (
    <>

      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={closeCart}
      />

  
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-xl flex flex-col">
        

        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Your Cart ({items.length})
          </h2>

          <button
            onClick={closeCart}
            className="p-2 text-gray-500 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>


        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.map((item: any) => (
            <div
              key={item.id}
              className="flex gap-4 p-3 bg-gray-100 rounded-lg shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {item.name}
                </h3>

                {item.color && (
                  <p className="text-xs font-semibold text-gray-500">
                    {item.color}
                  </p>
                )}

                <p className="text-sm font-semibold text-gray-900 mt-1">
                  ${item.price.toFixed(2)}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-gray-700"
                  >
                    <Minus className="w-3 h-3" />
                  </button>

                  <span className="text-sm font-medium w-6 text-center text-gray-400">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-gray-700"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

     
        <div className="border-t border-gray-200 p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-gray-500">
                Subtotal ({items.length} items)
              </span>

              <span className="font-medium text-gray-500">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="font-medium text-gray-500">
                Shipping
              </span>

              <span className="font-medium text-gray-500">
                {shipping === 0
                  ? "$0.00"
                  : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between text-gray-600 font-semibold pt-2 border-t border-gray-200">
              <span>Total</span>

              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={closeCart}
            className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={closeCart}
            className="w-full py-3 text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            View Cart
          </button>

          <div className="flex items-center justify-center gap-2 text-sm text-green-600">
            <Truck className="w-4 h-4" />

            <span>Free shipping on orders over $50!</span>
          </div>
        </div>
      </div>
    </>
  );
}