import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";

const ProductBasket = () => {
  const { cartItems, removeFromCart, addToCart, setCartItems } = useCart();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const increaseQty = (product) => {
    addToCart(product);
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setShowModal(true); 
    setTimeout(() => setCartItems([]), 200); 
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/"); 
  };

  const isCartEmpty = cartItems.length === 0;

  if (isCartEmpty && !showModal) {
    return (
      <>
        <Link 
        to="/" 
        className="inline-block mb-4 text-blue-600 hover:underline"
      >
        ← Back to Home
      </Link>

        <p className="p-6 text-center">Your cart is empty.</p>

      </>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      <h4>
        <button onClick={() => navigate(-1)} className="cursor-pointer text-indigo-600 text-xl">
          Home
        </button>{" "}
        / Product Details
      </h4>

      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center justify-between border-b py-4">
          <div className="flex items-center">
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 object-contain mr-4 cursor-pointer"
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-gray-600">${item.price} each</p>
              <p className="font-semibold">
                Total: ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="flex items-center">
            <button
              onClick={() => decreaseQty(item.id)}
              className="bg-rose-600 text-white px-2 py-1 rounded cursor-pointer"
            >
              -
            </button>
            <span className="px-3">{item.quantity}</span>
            <button
              onClick={() => increaseQty(item)}
              className="bg-cyan-600 text-white px-2 py-1 rounded cursor-pointer"
            >
              +
            </button>

            <button
              onClick={() => removeFromCart(item.id)}
              className="ml-4 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded cursor-pointer"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="mt-6 flex justify-between items-center">
        <h2 className="text-xl font-bold">Total Price:</h2>
        <p className="text-xl font-bold text-indigo-600">${totalPrice.toFixed(2)}</p>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={handleCheckout}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          disabled={isCartEmpty}
        >
          Checkout
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4 text-green-600">
              Purchase Successful! 🎉
            </h2>
            <p className="mb-4">Thank you for your order.</p>
            <button
              onClick={handleCloseModal}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductBasket;