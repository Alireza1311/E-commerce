import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { IoMoonOutline, IoSunnyOutline, IoNotificationsOutline, IoSearch, IoMenu, IoClose } from "react-icons/io5";
import { SlBasket } from "react-icons/sl";
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProduct } from '../services/ProductService';
import { BsPersonCircle } from "react-icons/bs";

const Topbar = () => {
  const { theme, setTheme } = useTheme();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New sale on Electronics!' },
    { id: 2, text: 'Your order has been shipped.' },
    { id: 3, text: '50% off selected items.' }
  ]);

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check login state from localStorage
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) setCurrentUser(user);
  }, []);

  useEffect(() => {
    getProduct()
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredProducts([]);
    } else {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/login");
  };

  const handleBasketClick = () => {
    if (!currentUser) {
      navigate("/login");
    } else {
      navigate("/basket");
    }
  };

  return (
    <div className='w-full fixed top-0 left-0 z-50 bg-white dark:bg-black shadow-md dark:shadow-gray-200 shadow-gray-700'>
      <div className="flex justify-between items-center px-4 relative">

        {/* Logo */}
        <div className="flex items-center">
          <img src="images/Logo.png" className="w-20 dark:filter dark:invert cursor-pointer" />
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center space-x-4">

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white text-sm w-64"
            />
            <IoSearch className='absolute left-3 top-2.5 text-gray-400 dark:text-gray-200 text-lg' />
            {searchTerm && filteredProducts.length > 0 && (
              <div className="absolute mt-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto w-full z-50">
                {filteredProducts.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex items-center px-4 py-2 hover:bg-indigo-100 dark:hover:bg-gray-700"
                    onClick={() => setSearchTerm('')}
                  >
                    <img src={product.image} alt={product.title} className="w-10 h-10 object-contain mr-3" />
                    <span className="truncate text-sm">{product.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              className='text-xl hover:text-indigo-600 transition-colors duration-150 relative top-1 -right-1 cursor-pointer'
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <IoNotificationsOutline />
              {notifications.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                  {notifications.length}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-50">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-gray-500 dark:text-gray-300">No new notifications</p>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className="px-4 py-2 border-b last:border-b-0 hover:bg-indigo-100 dark:hover:bg-gray-700 cursor-pointer">
                      {n.text}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Basket */}
          <button onClick={handleBasketClick} className="relative">
            <SlBasket className='text-xl hover:text-indigo-600 transition-colors duration-150'/>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                {totalQuantity}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
            className={`${theme === 'dark' ? 'text-amber-400' : 'text-indigo-600'} cursor-pointer text-2xl`}
          >
            {theme === 'light' ? <IoMoonOutline/> : <IoSunnyOutline/>}
          </button>

          {/* Auth */}
          {currentUser ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Hi, {currentUser.firstName}</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-2">
              <Link to="/login" className="px-3 py-1 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">Login</Link>
              <Link to="/signup" className="px-3 py-1 text-sm rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors">Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center space-x-4">
          <button onClick={() => setShowNotifications(!showNotifications)} className='text-xl hover:text-indigo-600 relative'>
            <IoNotificationsOutline />
            {notifications.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                {notifications.length}
              </span>
            )}
          </button>

          <button onClick={handleBasketClick} className="relative">
            <SlBasket className='text-xl hover:text-indigo-600'/>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                {totalQuantity}
              </span>
            )}
          </button>

          <button onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
            className={`${theme === 'dark' ? 'text-amber-400' : 'text-indigo-600'} cursor-pointer text-2xl`}>
            {theme === 'light' ? <IoMoonOutline/> : <IoSunnyOutline/>}
          </button>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-2xl">
            {mobileMenuOpen ? <IoClose /> : <IoMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 w-full px-4 py-4 flex flex-col space-y-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white w-full"
            />
            <IoSearch className='absolute left-3 top-2.5 text-gray-400 dark:text-gray-200 text-lg' />
            {searchTerm && filteredProducts.length > 0 && (
              <div className="absolute mt-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto w-full z-50">
                {filteredProducts.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex items-center px-4 py-2 hover:bg-indigo-100 dark:hover:bg-gray-700"
                    onClick={() => { setSearchTerm(''); setMobileMenuOpen(false); }}
                  >
                    <img src={product.image} alt={product.title} className="w-10 h-10 object-contain mr-3" />
                    <span className="truncate text-sm">{product.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {currentUser ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Hi, {currentUser.firstName}</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-2">
              <Link to="/login" className="px-3 py-1 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">Login</Link>
              <Link to="/signup" className="px-3 py-1 text-sm rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors">Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Topbar;
