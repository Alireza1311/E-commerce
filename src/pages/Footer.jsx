import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      id="footer"
      className="w-full bg-white/10 dark:bg-black/20 backdrop-blur-md shadow-md text-gray-800 dark:text-gray-200 py-16 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo / Brand */}
        <div className="flex flex-col items-center md:items-start">
          <div className="w-28 h-28 p-2 bg-white dark:bg-black flex items-center justify-center">
            <img
              src="/images/Logo.png"
              alt="Logo"
              className="w-full h-full cursor-pointer dark:filter dark:invert"
            />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            &copy; 2025 Alireza Aliahmadi. All rights reserved.

          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-6 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-indigo-600 dark:text-indigo-400">Company</h4>
            <a href="#" className="hover:text-indigo-500 transition-colors">About Us</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Careers</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Contact</a>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-indigo-600 dark:text-indigo-400">Support</h4>
            <a href="#" className="hover:text-indigo-500 transition-colors">Help Center</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-indigo-500 text-2xl transition-colors"><FaFacebookF /></a>
          <a href="#" className="hover:text-indigo-500 text-2xl transition-colors"><FaTwitter /></a>
          <a href="#" className="hover:text-indigo-500 text-2xl transition-colors"><FaInstagram /></a>
          <a href="#" className="hover:text-indigo-500 text-2xl transition-colors"><FaLinkedinIn /></a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
