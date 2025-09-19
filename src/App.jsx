import React, {useState} from 'react'
import { Routes, Route } from 'react-router-dom'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'
import Home from './pages/Home'
import Footer from './pages/Footer'

const SECTIONS = ["home", "about", "contact", "portfolio"];

const App = () => {
  
  const [activeSection, setActiveSection] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleSetActiveSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsSidebarOpen(false);
  };
  
  return (
    <div className="flex relative h-screen">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <main className="flex-grow overflow-auto h-screen">
        <section id='home' className='min-h-screen'>
          <Home />
        </section>
        <section id='productlist' className='min-h-screen'>
          <ProductList/>
        </section>
        <section id='footer' className='py-10 shadow-2xl shadow-gray-700 dark:shadow-gray-200' >
          <Footer/>
        </section>
      </main>

    </div>
  )
}

export default App


