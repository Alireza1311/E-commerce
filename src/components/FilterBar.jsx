import { useState, useEffect } from 'react';
import { IoStar } from "react-icons/io5";

const FilterBar = ({ products, setFilteredProducts, categories }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    let filtered = [...products];

    if (activeCategory) {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    filtered = filtered.filter(p => Math.floor(p.rating.rate) >= minRating);

    setFilteredProducts(filtered);
  }, [activeCategory, priceRange, minRating, products, setFilteredProducts]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 p-4 bg-white dark:bg-gray-900 shadow-md rounded-lg">

      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(prev => prev === category ? null : category)}
            className={`px-4 py-1 rounded-full text-sm font-medium transition-all cursor-pointer
              ${activeCategory === category ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-600 hover:text-indigo-700 dark:hover:text-white'}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm dark:text-white">${priceRange[0]}</span>
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange[0]}
          onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
          className="accent-indigo-600 w-24"
        />
        <span className="text-sm dark:text-white">-</span>
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange[1]}
          onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="accent-indigo-600 w-24"
        />
        <span className="text-sm dark:text-white">${priceRange[1]}</span>
      </div>

      <div className="flex items-center gap-1">
        {[1,2,3,4,5].map(star => (
          <button
            key={star}
            onClick={() => setMinRating(star)}
            className={`text-lg transition-colors ${star <= minRating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'} hover:text-yellow-400`}
          >
            <IoStar />
          </button>
        ))}
        <span className="text-sm dark:text-white ml-2">Min Rating</span>
      </div>

    </div>
  );
};

export default FilterBar;
