import { useState, useEffect } from "react";
import { getProduct } from "../services/ProductService";
import { IoStar, IoFilter } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import FilterBar from "../components/FilterBar";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getProduct()
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        const uniqueCategories = [...new Set(res.data.map(p => p.category))];
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch((err) => {
        console.log("error = ", err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <div className="p-4 -mt-20 sm:-mt-20 md:-mt-10 lg:mt-10">
      <p className="font-bold text-3xl">Product List</p>
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowFilters(prev => !prev)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-colors duration-200 cursor-pointer"
        >
          <IoFilter className="mr-2 text-lg" /> Filters
        </button>
      </div>

      {showFilters && (
        <FilterBar 
          products={products} 
          setFilteredProducts={setFilteredProducts} 
          categories={categories} 
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            <Link to={`/product/${product.id}`} className="flex justify-center items-center h-56 bg-gray-50 dark:bg-gray-900 p-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full object-contain"
              />
            </Link>

            <div className="p-4 flex flex-col flex-1">
              <h2 className="text-lg font-semibold truncate">{product.title}</h2>
              <div className="flex items-center text-yellow-500 mt-2">
                <IoStar className="text-yellow-400" />
                <span className="ml-1 text-sm">{product.rating.rate}</span>
              </div>
              <p className="text-indigo-600 font-bold mt-2 text-lg">${product.price}</p>
              <button
                onClick={() => handleAddToCart(product)}
                className="mt-auto w-full cursor-pointer flex justify-center items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-colors duration-200"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
