import { useState } from "react";
import { Link } from "react-router-dom";

const produits = [
  {
    id: 1,
    titre: "Ordinateur Portable HP EliteBook",
    description: "Performant, léger et idéal pour le travail ou les études. Processeur Intel i7, 16GB RAM, SSD 512GB.",
    prix: "7990 Dhs",
    prixOriginal: "9990 Dhs",
    image: "https://tse1.mm.bing.net/th/id/OIP.RiHzTpeSkC7u_rlqCXmu5AHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    caracteristiques: ["Intel i7", "16GB RAM", "SSD 512GB", "15.6\" FHD"],
    enStock: true,
    note: 4.5
  },
  {
    id: 2,
    titre: "MacBook Air M2",
    description: "Design élégant, autonomie exceptionnelle et rapidité. Puce Apple M2, 8GB RAM, SSD 256GB.",
    prix: "11990 Dhs",
    prixOriginal: "12990 Dhs",
    image: "https://th.bing.com/th/id/R.f48c85252e3daea7e8ac3a1f7ecfaf14?rik=ytNsd701sYm9rw&pid=ImgRaw&r=0",
    caracteristiques: ["Apple M2", "8GB RAM", "SSD 256GB", "13.6\" Retina"],
    enStock: true,
    note: 4.8
  },
  {
    id: 3,
    titre: "Dell Inspiron Gaming",
    description: "Fiable, robuste et parfait pour le gaming et la bureautique. RTX 3050, 16GB RAM, SSD 1TB.",
    prix: "6990 Dhs",
    prixOriginal: "8990 Dhs",
    image: "https://th.bing.com/th/id/R.e9a669b1bf22e8bcb9578ff83cfe4c17?rik=I3shM5ueCRxSEA&pid=ImgRaw&r=0",
    caracteristiques: ["RTX 3050", "16GB RAM", "SSD 1TB", "144Hz Display"],
    enStock: false,
    note: 4.3
  },
  {
    id: 4,
    titre: "Asus ROG Strix",
    description: "Ultra-performance pour le gaming compétitif. RTX 4070, 32GB RAM, SSD 2TB NVMe.",
    prix: "18990 Dhs",
    prixOriginal: "21990 Dhs",
    image: "https://th.bing.com/th/id/R.58512b2a4b96064eeab0751edb06717e?rik=HDBXrRSgfb01MA&pid=ImgRaw&r=0",
    caracteristiques: ["RTX 4070", "32GB RAM", "SSD 2TB", "240Hz QHD"],
    enStock: true,
    note: 4.9
  },
  {
    id: 5,
    titre: "Lenovo ThinkPad",
    description: "Professionnel et durable, conçu pour les entreprises. Sécurité avancée et autonomie longue.",
    prix: "8990 Dhs",
    prixOriginal: "10990 Dhs",
    image: "https://p1-ofp.static.pub/fes/cms/2023/04/19/ethra8i8g8zwth4z3uh3pjmssvb7sg643450.png",
    caracteristiques: ["Intel i5", "8GB RAM", "SSD 512GB", "14\" FHD"],
    enStock: true,
    note: 4.4
  },
  {
    id: 6,
    titre: "Microsoft Surface Pro",
    description: "Polyvalent 2-en-1, écran tactile et stylet inclus. Parfait pour la créativité.",
    prix: "12990 Dhs",
    prixOriginal: "14990 Dhs",
    image: "https://www.techbook.de/data/uploads/2017/06/surface-pro_1497435751.jpg",
    caracteristiques: ["Écran Tactile", "Stylet inclus", "SSD 512GB", "13\" PixelSense"],
    enStock: true,
    note: 4.6
  }
];

export default function Produit() {
  const [panier, setPanier] = useState([]);
  const [notification, setNotification] = useState(null);

  const ajouterPanier = (produit) => {
    setPanier([...panier, produit.id]);
    setNotification(produit.titre);
    
    // Reset notification after 3 seconds
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const renderStars = (note) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
          i < Math.floor(note) ? "text-yellow-400" : "text-gray-600"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-950 to-black py-12 px-4 relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-800 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse delay-500"></div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-slideIn">
          ✅ {notification} ajouté au panier !
        </div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            Nos{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Produits
            </span>
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-6">
            Découvrez notre sélection d'ordinateurs haute performance pour tous vos besoins
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Compteur panier */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-blue-200">
            {panier.length > 0 ? (
              <span className="bg-cyan-600 text-white px-4 py-2 rounded-full animate-pulse">
                🛒 {panier.length} produit(s) dans le panier
              </span>
            ) : (
              <span className="text-blue-300">Votre panier est vide</span>
            )}
          </div>
          <Link
            to="/panier"
            className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
          >
            Voir le panier
          </Link>
        </div>

        {/* Grille des produits */}
        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {produits.map((produit) => (
            <div
              key={produit.id}
              className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:transform hover:-translate-y-3 animate-fadeIn relative overflow-hidden"
            >
              
              {/* Badge promotion */}
              {produit.prixOriginal && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 animate-pulse">
                  -{Math.round((1 - parseInt(produit.prix) / parseInt(produit.prixOriginal)) * 100)}%
                </div>
              )}

              {/* État stock */}
              <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold z-10 ${
                produit.enStock 
                  ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                  : "bg-red-500/20 text-red-300 border border-red-500/30"
              }`}>
                {produit.enStock ? "✓ En stock" : "✗ Rupture"}
              </div>

              {/* Image */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                <img
                  src={produit.image}
                  alt={produit.titre}
                  className="w-32 h-32 mx-auto object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Note */}
              <div className="flex items-center justify-center mb-4">
                <div className="flex">
                  {renderStars(produit.note)}
                </div>
                <span className="text-blue-300 ml-2 text-sm">({produit.note})</span>
              </div>

              {/* Titre */}
              <h3 className="text-xl font-bold text-white text-center mb-3 group-hover:text-cyan-300 transition-colors duration-300">
                {produit.titre}
              </h3>

              {/* Description */}
              <p className="text-blue-200 text-center mb-4 leading-relaxed">
                {produit.description}
              </p>

              {/* Caractéristiques */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {produit.caracteristiques.map((carac, index) => (
                  <span
                    key={index}
                    className="bg-blue-800/50 text-cyan-300 px-3 py-1 rounded-full text-sm border border-blue-700/50"
                  >
                    {carac}
                  </span>
                ))}
              </div>

              {/* Prix */}
              <div className="text-center mb-6">
                {produit.prixOriginal && (
                  <span className="text-red-400 line-through text-lg mr-2">
                    {produit.prixOriginal}
                  </span>
                )}
                <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  {produit.prix}
                </span>
              </div>

              {/* Bouton */}
              <button
                onClick={() => ajouterPanier(produit)}
                disabled={!produit.enStock}
                className={`w-full py-4 px-6 rounded-xl font-bold text-white transition-all duration-500 transform hover:scale-105 ${
                  produit.enStock
                    ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 hover:shadow-2xl hover:shadow-cyan-500/25"
                    : "bg-gray-600 cursor-not-allowed opacity-50"
                }`}
              >
                {produit.enStock ? (
                  <span className="flex items-center justify-center gap-2">
                    <span>🛒 Ajouter au panier</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                ) : (
                  "Rupture de stock"
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Section supplémentaire */}
        <div className="mt-16 text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Besoin d'aide pour choisir ?
            </h2>
            <p className="text-blue-200 text-xl mb-6">
              Notre équipe d'experts est là pour vous guider vers le produit parfait
            </p>
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
            >
              📞 Contactez nos experts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}