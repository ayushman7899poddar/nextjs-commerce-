'use client';

import React, { useState,useEffect } from 'react';
import Image from 'next/image';
import { 
  FiX, 
  FiSearch, 
  FiUser, 
  FiShoppingCart, 
  FiChevronDown,
  FiMenu
} from 'react-icons/fi';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube, 
  FaLinkedinIn 
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);

    const messages = [
    "Call/Whatsapp - 7700043200",
    "For Sales Enquiries: sales@3dlab.com",
    "Customer Support: support@3dlab.com",
  ];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false); // start fade-out
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setVisible(true); // fade-in new text
      }, 500); // match duration with Tailwind classes
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  return (
    <header className="w-full">
      {/* Top Header Bar */}
 <div className="bg-orange-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Contact Info - Centered on mobile, left on desktop */}
        <div className="flex-1 flex justify-center">
          <span
            className={`text-sm text-white font-medium transform transition-all duration-500 ease-in-out ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
          >
            {messages[index]}
          </span>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center space-x-3">
          <a href="#" className="text-white hover:text-gray-200 transition-colors">
            <FaXTwitter className="w-4 h-4" />
          </a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors">
            <FaFacebookF className="w-4 h-4" />
          </a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors">
            <FaInstagram className="w-4 h-4" />
          </a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors">
            <FaYoutube className="w-4 h-4" />
          </a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors">
            <FaLinkedinIn className="w-4 h-4" />
          </a>
          <button className="text-white hover:text-gray-200 transition-colors">
            <FiX className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-600 hover:text-gray-800 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <FiMenu className="w-6 h-6" />
          </button>

{/* Logo - Centered */}
<div className="absolute left-1/2 transform -translate-x-1/2 lg:relative lg:left-auto lg:transform-none">
  <div className="flex items-center space-x-3">
    <span className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md tracking-wide">
      3D Lab
    </span>
   
  </div>
</div>




          {/* Navigation Menu - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Home
            </a>
            <a href="/8th-anniversary-sale" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              8th Anniversary Sale
            </a>
            <div className="relative">
              <button 
                className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium transition-colors"
                onClick={() => setIsCollectionOpen(!isCollectionOpen)}
              >
                <span>Collection</span>
                <FiChevronDown className="w-4 h-4" />
              </button>
              
              {/* Collection Dropdown */}
              {isCollectionOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                  <div className="py-2">
                    <a href="/collection/kids" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Kids</a>
                    <a href="/collection/festival" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Festival</a>
                    <a href="/collection/corporate" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Corporate</a>
                  </div>
                </div>
              )}
            </div>
            <a href="/contact-us" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Contact Us
            </a>
          </nav>

         

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <FiSearch className="w-5 h-5" />
            </button>
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <FiUser className="w-5 h-5" />
            </button>
            <button className="text-gray-600 hover:text-gray-800 transition-colors relative">
              <FiShoppingCart className="w-5 h-5" />
              {/* Cart Badge */}
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 border-t border-gray-200 pt-4">
            <nav className="flex flex-col space-y-4">
              <a href="/" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Home
              </a>
              <a href="/8th-anniversary-sale" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                8th Anniversary Sale
              </a>
              <div className="space-y-2">
                <button 
                  className="flex items-center justify-between w-full text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  onClick={() => setIsCollectionOpen(!isCollectionOpen)}
                >
                  <span>Collection</span>
                  <FiChevronDown className={`w-4 h-4 transform transition-transform ${isCollectionOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCollectionOpen && (
                  <div className="pl-4 space-y-2">
                    <a href="/collection/kids" className="block text-sm text-gray-600 hover:text-gray-800">Kids</a>
                    <a href="/collection/festival" className="block text-sm text-gray-600 hover:text-gray-800">Festival</a>
                    <a href="/collection/corporate" className="block text-sm text-gray-600 hover:text-gray-800">Corporate</a>
                  </div>
                )}
              </div>
              <a href="/contact-us" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;