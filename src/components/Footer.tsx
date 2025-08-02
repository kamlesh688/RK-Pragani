import React from 'react';
import { Phone, MessageCircle, Clock, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-400 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-yellow-400 rounded-full"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              RK Super Mart
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Your trusted neighborhood mart, now online. Fresh groceries, bakery items, 
              and daily essentials delivered to your doorstep with love and care.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </button>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-full flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold">
                <Phone className="h-4 w-4" />
                <span>Call Us</span>
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-green-400">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-colors duration-300">
                  <Phone className="h-5 w-5 text-green-400" />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-colors duration-300">
                  <Mail className="h-5 w-5 text-green-400" />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">hello@rksupermart.com</span>
              </div>
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-colors duration-300">
                  <MapPin className="h-5 w-5 text-green-400" />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">Main Market, Sector 14</span>
              </div>
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-colors duration-300">
                  <Clock className="h-5 w-5 text-green-400" />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">7 AM - 10 PM Daily</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-green-400">Quick Links</h4>
            <div className="space-y-3">
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-x-2 font-medium">About Us</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-x-2 font-medium">Delivery Policy</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-x-2 font-medium">Return Policy</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-x-2 font-medium">Privacy Policy</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-all duration-300 hover:translate-x-2 font-medium">Terms of Service</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-16 pt-12 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-lg">
              © 2024 RK Super Mart. Made with ❤️ for our community.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                <span className="sr-only">Facebook</span>
                <div className="w-8 h-8 bg-gray-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <span className="text-sm font-bold">f</span>
                </div>
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                <span className="sr-only">Instagram</span>
                <div className="w-8 h-8 bg-gray-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <span className="text-sm font-bold">ig</span>
                </div>
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                <span className="sr-only">Twitter</span>
                <div className="w-8 h-8 bg-gray-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <span className="text-sm font-bold">tw</span>
                </div>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm">
            © 2024 RK Super Mart. Made with ❤️ for our community.
          </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;