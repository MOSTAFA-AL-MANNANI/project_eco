export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <span className="font-semibold text-lg mb-2 md:mb-0">
          © {new Date().getFullYear()} Mostafa Shop. Tous droits réservés.
        </span>
        <div className="flex space-x-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="mailto:contact@mostafashop.com"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}