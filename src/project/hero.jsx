import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-950 to-black py-12 px-4 flex flex-col-reverse md:flex-row items-center justify-between relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-700 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
      </div>

      {/* Texte */}
      <div className="md:w-1/2 text-center md:text-left space-y-6 relative z-10 p-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-2xl leading-tight">
          Bienvenue chez{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent animate-pulse">
            Mostafa Shop
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-blue-200 font-light leading-relaxed max-w-2xl">
          Découvrez l'excellence technologique avec nos{" "}
          <span className="text-cyan-300 font-semibold">ordinateurs haute performance</span>. 
          Des machines conçues pour vos plus grands projets.
        </p>

        <p className="text-lg text-blue-300/80 max-w-2xl">
          🚀 Processeurs dernière génération • 🎮 Cartes graphiques puissantes • 💾 Stockage ultra-rapide
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            to="/produit"
            className="group relative bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold px-8 py-4 rounded-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 hover:scale-105 transform hover:-translate-y-1"
          >
            <span className="relative z-10">Découvrir nos produits</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
          
          <Link
            to="/about"
            className="group border-2 border-blue-400 text-blue-300 font-bold px-8 py-4 rounded-xl hover:bg-blue-400 hover:text-white transition-all duration-500 hover:scale-105 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
          >
            En savoir plus
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-8 max-w-md">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-300">500+</div>
            <div className="text-sm text-blue-300">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-300">50+</div>
            <div className="text-sm text-blue-300">Produits disponibles</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-300">24/7</div>
            <div className="text-sm text-blue-300">Support client</div>
          </div>
        </div>
      </div>

      {/* Image et Video Section */}
      <div className="md:w-1/2 flex flex-col items-center justify-center space-y-8 mb-8 md:mb-0 relative z-10">
        {/* Image principale */}
        <div className="relative group">
          <img
            src="https://img.icons8.com/color/96/000000/laptop.png"
            alt="Ordinateur haut de gamme"
            className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 object-contain drop-shadow-2xl animate-float"
          />
          <div className="absolute inset-0 bg-cyan-400 rounded-full mix-blend-overlay filter blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-ping"></div>
        </div>

        {/* Video Preview */}
        <div className="relative group cursor-pointer">
          <div className="w-64 h-36 md:w-80 md:h-44 bg-gradient-to-br from-blue-800 to-cyan-700 rounded-2xl shadow-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-2"></div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-white font-semibold text-sm">Découvrez notre showroom</p>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-400 rounded-full opacity-60 animate-bounce"></div>
        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full opacity-60 animate-bounce delay-1000"></div>
        <div className="absolute top-1/2 -right-8 w-4 h-4 bg-purple-400 rounded-full opacity-60 animate-pulse"></div>
      </div>
    </section>
  );
}