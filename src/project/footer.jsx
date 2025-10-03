import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-blue-950 to-black text-white pt-16 pb-8 px-4 relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="https://img.icons8.com/color/48/000000/laptop.png"
                alt="Mostafa Shop Logo"
                className="w-12 h-12 animate-pulse"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Mostafa Shop
              </span>
            </div>
            <p className="text-blue-200 leading-relaxed">
              Votre partenaire de confiance pour des ordinateurs haute performance. 
              Qualité, fiabilité et service exceptionnel depuis 5 ans.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-300 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110">
                <span className="sr-only">Facebook</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-blue-300 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110">
                <span className="sr-only">Twitter</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.016 10.016 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="text-blue-300 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110">
                <span className="sr-only">Instagram</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.273 14.856 3.783 13.705 3.783 12.41s.49-2.448 1.343-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.853.875 1.343 2.026 1.343 3.323s-.49 2.448-1.343 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                </svg>
              </a>
              <a href="#" className="text-blue-300 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-blue-200 hover:text-cyan-300 transition-all duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                  Hero
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-blue-200 hover:text-cyan-300 transition-all duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/produit" 
                  className="text-blue-200 hover:text-cyan-300 transition-all duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                  Produit
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-blue-200 hover:text-cyan-300 transition-all duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                  Contact
                </Link>
              </li>
              <li>
                <Link 
                  to="/panier" 
                  className="text-blue-200 hover:text-cyan-300 transition-all duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                  Panier
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">Nos Produits</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-blue-200 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-2 transform block">
                  Ordinateurs Portables
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-2 transform block">
                  PC Gaming
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-2 transform block">
                  Accessoires
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-2 transform block">
                  Périphériques
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-2 transform block">
                  Équipements Réseau
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-cyan-400 mt-1">📍</span>
                <span className="text-blue-200">
                  123 Rue de la Technologie<br />
                  75001 Paris, France
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-cyan-400">📞</span>
                <span className="text-blue-200">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-cyan-400">✉️</span>
                <span className="text-blue-200">contact@mostafashop.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-cyan-400">🕒</span>
                <span className="text-blue-200">Lun - Ven: 9h - 18h</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold text-cyan-300 mb-3">Newsletter</h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-2 bg-blue-900/50 border border-blue-700 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400 transition-colors duration-300"
                />
                <button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-blue-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-300 text-center md:text-left">
              <p>&copy; 2024 Mostafa Shop. Tous droits réservés.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-300">
              <a href="#" className="hover:text-cyan-300 transition-colors duration-300">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-cyan-300 transition-colors duration-300">
                Conditions d'utilisation
              </a>
              <a href="#" className="hover:text-cyan-300 transition-colors duration-300">
                Mentions légales
              </a>
              <a href="#" className="hover:text-cyan-300 transition-colors duration-300">
                CGV
              </a>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex justify-center mt-6 space-x-4">
            <div className="bg-white p-2 rounded-lg">
              <span className="text-xs font-bold text-gray-800">VISA</span>
            </div>
            <div className="bg-white p-2 rounded-lg">
              <span className="text-xs font-bold text-gray-800">MC</span>
            </div>
            <div className="bg-white p-2 rounded-lg">
              <span className="text-xs font-bold text-gray-800">PayPal</span>
            </div>
            <div className="bg-white p-2 rounded-lg">
              <span className="text-xs font-bold text-gray-800">CB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 right-10 w-4 h-4 bg-cyan-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute bottom-20 left-10 w-3 h-3 bg-blue-400 rounded-full opacity-60 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-20 w-2 h-2 bg-purple-400 rounded-full opacity-60 animate-ping"></div>
    </footer>
  );
}