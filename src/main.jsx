import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ProductProvider } from './context/ProductContext.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import ProductBasket from './pages/ProductBasket.jsx';
import Login from './components/Login.jsx';
import SignUp from './components/SignUp.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeProvider>
        <CartProvider>
          <ProductProvider>
            <BrowserRouter>
              <Routes>
                <Route path='/*' element={<App/>}/>
                <Route path='/product/:id' element={<ProductDetails/>}/>
                <Route path='/basket' element={<ProductBasket/>}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='/signup' element={<SignUp/>}/>
              </Routes>
            </BrowserRouter>
          </ProductProvider>
        </CartProvider>
      </ThemeProvider>
  </StrictMode>,
)
