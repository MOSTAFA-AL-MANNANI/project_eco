import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-950 to-black py-12 px-4 relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            À propos de{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Mostafa Shop
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-8 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Contenu texte */}
          <div className="lg:w-1/2 space-y-8">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:transform hover:-translate-y-2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Votre partenaire <span className="text-cyan-300">technologie</span> de confiance
              </h2>
              
              <p className="text-lg text-blue-200 leading-relaxed mb-6">
                Fondé avec une passion pour l'innovation technologique, 
                <span className="text-cyan-300 font-semibold"> Mostafa Shop </span>
                s'est imposé comme le leader incontournable dans la vente d'ordinateurs 
                haut de gamme. Notre mission : vous fournir des machines exceptionnelles 
                qui repoussent les limites de la performance.
              </p>

              <p className="text-lg text-blue-200 leading-relaxed mb-8">
                Chaque produit est soigneusement sélectionné et testé pour garantir 
                une expérience utilisateur optimale. De la bureautique au gaming professionnel, 
                nous avons la solution adaptée à vos besoins.
              </p>

              {/* Statistiques */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center group hover:transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-cyan-400 group-hover:text-white">5+</div>
                  <div className="text-sm text-blue-300 group-hover:text-cyan-200">Années d'expérience</div>
                </div>
                <div className="text-center group hover:transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-cyan-400 group-hover:text-white">1000+</div>
                  <div className="text-sm text-blue-300 group-hover:text-cyan-200">Clients satisfaits</div>
                </div>
                <div className="text-center group hover:transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-bold text-cyan-400 group-hover:text-white">24/7</div>
                  <div className="text-sm text-blue-300 group-hover:text-cyan-200">Support technique</div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/produit"
                  className="group bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-500 hover:scale-105 transform text-center"
                >
                  <span className="flex items-center justify-center gap-2">
                    Découvrir nos produits
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </Link>
                
                <Link
                  to="/contact"
                  className="group border-2 border-cyan-400 text-cyan-300 font-bold px-8 py-4 rounded-xl hover:bg-cyan-400 hover:text-white transition-all duration-500 hover:scale-105 transform text-center"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>

          {/* Section média */}
          <div className="lg:w-1/2 space-y-8">
            
            {/* Image principale avec animation */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <img
                src="https://img.icons8.com/color/96/000000/laptop-coding.png"
                alt="Équipe Mostafa Shop"
                className="relative w-48 h-48 md:w-64 md:h-64 mx-auto object-contain drop-shadow-2xl animate-float"
              />
            </div>

            {/* Video Preview */}
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative w-full h-48 md:h-64 bg-gradient-to-br from-blue-800 to-cyan-700 rounded-xl shadow-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300">
                    <div className="w-0 h-0 border-l-[24px] border-l-white border-y-[14px] border-y-transparent ml-2 group-hover:scale-110 transition-transform duration-300"></div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <p className="text-white font-bold text-lg mb-2">Notre histoire en vidéo</p>
                  <p className="text-cyan-200 text-sm">Découvrez notre passion pour la technologie</p>
                </div>
              </div>
            </div>

            {/* Icônes de valeurs */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center group hover:transform hover:scale-110 transition-all duration-300">
                <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-cyan-500/30">
                  <span className="text-2xl">🚀</span>
                </div>
                <div className="text-cyan-300 font-semibold">Performance</div>
              </div>
              <div className="text-center group hover:transform hover:scale-110 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-500/30">
                  <span className="text-2xl">💎</span>
                </div>
                <div className="text-cyan-300 font-semibold">Qualité</div>
              </div>
              <div className="text-center group hover:transform hover:scale-110 transition-all duration-300">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-500/30">
                  <span className="text-2xl">⚡</span>
                </div>
                <div className="text-cyan-300 font-semibold">Rapidité</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section supplémentaire */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">Notre Vision</h3>
            <p className="text-blue-200">
              Révolutionner l'expérience d'achat d'ordinateurs en offrant des produits 
              d'exception accompagnés d'un service client hors pair.
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-blue-400/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-blue-400 mb-4">Notre Engagement</h3>
            <p className="text-blue-200">
              Garantir la satisfaction de chaque client grâce à des produits testés 
              et un support technique disponible 24h/24.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}