import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import Logo from '../assets/images/Logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#002B55] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Newsletter Section */}
          <div className="lg:col-span-2 relative">
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a4a73]/20 to-[#9AD94B]/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10 p-6 rounded-2xl border border-[#1a4a73]/30 hover:border-[#9AD94B]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#9AD94B]/20">
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white to-[#9AD94B] bg-clip-text text-transparent">
                Join Our JF Products
              </h3>
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                We'll tell you about store updates and discounts
              </p>
              
              <div className="space-y-5">
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-5 py-4 rounded-xl bg-[#1a4a73] border border-[#2d5a85] text-white placeholder-gray-400 focus:outline-none focus:border-[#9AD94B] focus:shadow-lg focus:shadow-[#9AD94B]/25 transition-all duration-300 group-hover:border-[#9AD94B]/70 hover:bg-[#1e5080] hover:shadow-md"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#9AD94B]/0 to-[#9AD94B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                
                <div className="flex items-center space-x-3 text-sm group cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="newsletter"
                      className="w-5 h-5 text-[#9AD94B] bg-[#1a4a73] border-2 border-[#2d5a85] rounded focus:ring-[#9AD94B] focus:ring-2 hover:border-[#9AD94B] transition-colors duration-200"
                    />
                    <div className="absolute inset-0 rounded bg-[#9AD94B]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
                  </div>
                  <label htmlFor="newsletter" className="text-gray-300 group-hover:text-white transition-colors duration-200 cursor-pointer">
                    Yes, subscribe me to your newsletter.
                  </label>
                </div>
                
                <button className="w-full bg-gradient-to-r from-white to-gray-100 text-[#002B55] font-bold py-4 px-6 rounded-xl hover:from-[#9AD94B] hover:to-[#8bc43f] hover:text-white hover:shadow-xl hover:shadow-[#9AD94B]/30 transform hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden">
                  <span className="relative z-10">Join Now</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#9AD94B] to-[#68C03B] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Information Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Information</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Blogs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Helpful Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Helpful</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                  My Account
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Company Info Section */}
        <div className="mt-12 pt-8 border-t border-[#1a4a73]">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            
            {/* Company Logo and Branches */}
            <div className="flex items-center space-x-4 mb-6 lg:mb-0">
              <div className="w-20 bg-white rounded-full flex items-center justify-center shadow-lg p-2">
                <img 
                  src={Logo} 
                  alt="JF Products Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Our Branches</h4>
                <p className="text-gray-300 text-sm">
                  Coimbatore, Chennai, Hyderabad, Goa, Kochi
                </p>
              </div>
            </div>

            {/* Contact Us Button */}
            <button className="bg-[#9AD94B] text-[#002B55] font-semibold px-6 py-2 rounded-lg hover:bg-[#8bc43f] transition-colors duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-white text-gray-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm mb-4 sm:mb-0">
              Copyright © 2025 JF Products. All rights reserved
            </p>
            
            {/* Social Media Icons */}
            <div className="flex items-center space-x-4">
              <a 
                href="#" 
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#002B55] hover:text-white transition-colors duration-200"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#002B55] hover:text-white transition-colors duration-200"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#002B55] hover:text-white transition-colors duration-200"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
