import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-950 shadow-xl border-b border-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo et nom du site */}
          <div className="flex items-center space-x-3">
            <img
              src="https://img.icons8.com/color/48/000000/laptop.png"
              alt="Logo"
              className="w-10 h-10 animate-pulse"
            />
            <span className="text-white font-bold text-xl tracking-wide bg-gradient-to-r from-blue-300 to-blue-100 bg-clip-text text-transparent">
              Mostafa Shop
            </span>
          </div>

          {/* Navigation desktop */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="text-blue-100 font-medium hover:text-white transition-all duration-300 relative group py-2"
            >
              Hero
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/about"
              className="text-blue-100 font-medium hover:text-white transition-all duration-300 relative group py-2"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/produit"
              className="text-blue-100 font-medium hover:text-white transition-all duration-300 relative group py-2"
            >
              Produit
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-blue-100 hover:text-white focus:outline-none focus:text-white p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation mobile */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-40 opacity-100 py-4" : "max-h-0 opacity-0"
        }`}>
          <div className="flex flex-col space-y-4 pb-4">
            <Link
              to="/"
              className="text-blue-100 font-medium hover:text-white transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-blue-900"
              onClick={() => setIsOpen(false)}
            >
              Hero
            </Link>
            <Link
              to="/about"
              className="text-blue-100 font-medium hover:text-white transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-blue-900"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/produit"
              className="text-blue-100 font-medium hover:text-white transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-blue-900"
              onClick={() => setIsOpen(false)}
            >
              Produit
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}