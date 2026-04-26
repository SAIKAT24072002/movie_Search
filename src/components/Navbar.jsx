import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Search, Film } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg border-b border-gray-800' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <Film className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-bold tracking-tighter text-primary">
                Saikat Movie Store
              </span>
            </Link>
            
            <div className="hidden md:flex gap-4 text-sm font-medium">
              <Link to="/" className={`hover:text-gray-300 transition-colors ${location.pathname === '/' ? 'text-white' : 'text-gray-400'}`}>Home</Link>
              <Link to="/favorites" className={`hover:text-gray-300 transition-colors ${location.pathname === '/favorites' ? 'text-white' : 'text-gray-400'}`}>My List</Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/favorites" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Heart className={`w-5 h-5 ${location.pathname === '/favorites' ? 'fill-primary text-primary' : ''}`} />
              <span className="hidden sm:inline text-sm font-medium">Favorites</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
