import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-4 px-4 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-xs text-gray-400">
        <span>© {currentYear} GOOGLESTORE.BOT</span>
        <span>•</span>
        <a href="#" className="hover:text-gray-600 transition-colors">
          Privacy
        </a>
        <span>•</span>
        <a href="#" className="hover:text-gray-600 transition-colors">
          Terms
        </a>
        <span>•</span>
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-red-400" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
