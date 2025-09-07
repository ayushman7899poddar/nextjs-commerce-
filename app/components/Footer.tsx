"use client";
import React, { useState } from "react";
import { FiPhone, FiMessageCircle, FiMail, FiHelpCircle } from "react-icons/fi";
import { BsChatDots } from "react-icons/bs";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="w-full bg-orange-200 text-gray-700">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col justify-between">
        {/* Top Sections */}
        <div className="flex flex-wrap w-full gap-8 mb-8 sm:flex-row">
          {/* Customer Care */}
          <nav className="flex-1 min-w-[250px]">
            <h6 className="text-lg font-semibold text-gray-800 mb-6">
              Customer Care
            </h6>
            <div className="space-y-4">
              <div className="flex items-center gap-3 hover:text-gray-800 cursor-pointer transition-colors">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <FiMessageCircle className="w-4 h-4" />
                </div>
                <a href="https://wa.me/7700043200" target="_blank" rel="noreferrer" className="text-base hover:underline">
                  Whatsapp
                </a>
              </div>
              <div className="flex items-center gap-3 hover:text-gray-800 cursor-pointer transition-colors">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <FiPhone className="w-4 h-4" />
                </div>
                <a href="tel:7700043200" className="text-base hover:underline">
                  7700043200
                </a>
              </div>
              <div className="flex items-center gap-3 hover:text-gray-800 cursor-pointer transition-colors">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <FiMail className="w-4 h-4" />
                </div>
                <a href="mailto:info@3dlab.com" className="text-base hover:underline">
                  Email Us
                </a>
              </div>
            </div>
          </nav>

          {/* Home */}
          <nav className="flex-1 min-w-[200px]">
            <h6 className="text-lg font-semibold text-gray-800 mb-6">Home</h6>
            <div className="space-y-3">
              <a href="/" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Home
              </a>
              <a href="/sale" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                8th Anniversary Sale
              </a>
              <a href="/collection" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Collection
              </a>
              <a href="/contact" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Contact Us
              </a>
            </div>
          </nav>

          {/* Policy */}
          <nav className="flex-1 min-w-[200px]">
            <h6 className="text-lg font-semibold text-gray-800 mb-6">
              Our Policy
            </h6>
            <div className="space-y-3">
              <a href="/privacy-policy" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Terms of Service
              </a>
              <a href="/refund-policy" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Refund Policy
              </a>
              <a href="/shipping-policy" className="block text-gray-600 hover:text-gray-800 text-base transition-colors hover:underline">
                Shipping Policy
              </a>
            </div>
          </nav>

          {/* Help */}
          <div className="flex-1 min-w-[280px]">
            <h6 className="text-lg font-semibold text-gray-800 mb-6">
              Need help?
            </h6>
            <div className="space-y-4">
              <div className="flex items-center gap-3 hover:text-gray-800 cursor-pointer transition-colors">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <FiHelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Call us 24/7</div>
                  <div className="font-semibold text-base text-gray-800">
                    7700043200
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 hover:text-gray-800 cursor-pointer transition-colors">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <BsChatDots className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">
                    Need help with your order?
                  </div>
                  <div className="font-semibold text-base text-gray-800">
                    Contact
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

       

      

        {/* Copyright */}
        <div className="w-full text-center text-sm text-gray-500">
          © {new Date().getFullYear()} 3DLAB | All Rights Reserved
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/7700043200"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors z-50"
        aria-label="Contact us on WhatsApp"
      >
        <FiMessageCircle className="w-6 h-6 text-white" />
      </a>
    </footer>
  );
};

export default Footer;
