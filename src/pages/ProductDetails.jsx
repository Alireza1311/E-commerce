import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/ProductService";
import { IoStar } from "react-icons/io5";
import { useCart } from "../context/CartContext";

import { Link } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("error = ", err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = (product) => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  if (loading) return <p className="text-center p-4">Loading...</p>;
  if (!product) return <p className="text-center p-4">Product not found.</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 dark:bg-gray-900 p-6">
      <div className="text-gray-800 dark:text-white flex items-center mb-6 w-full max-w-5xl">
        <p
          onClick={() => navigate(-1)}
          className="cursor-pointer text-lg text-indigo-600 hover:text-indigo-800"
        >
          Products
        </p>
        <span className="mx-2">/</span>
        <span className="text-lg font-medium">Product Details</span>
      </div>

      <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-2xl shadow-lg flex flex-col md:flex-row max-w-5xl w-full overflow-hidden">
        <div className="md:w-1/2 p-6 flex justify-center items-center bg-gray-50 dark:bg-gray-900">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-72 object-contain cursor-pointer"
          />
        </div>

        <div className="md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              {product.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              {product.description}
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              Category: {product.category}
            </p>
            <p className="text-indigo-600 dark:text-indigo-400 font-bold text-xl mb-2">
              ${product.price}
            </p>
            <p className="text-yellow-500 font-medium flex items-center">
              <IoStar className="text-yellow-400 mr-1" /> {product.rating.rate} ({product.rating.count} reviews)
            </p>
          </div>

          <button
            onClick={() => handleAddToCart(product)}
            className="cursor-pointer mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-semibold transition"
          >
            <Link to='/basket'>Add to Cart</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
