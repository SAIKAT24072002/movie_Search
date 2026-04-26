import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play, Plus, Info } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const MovieCard = ({ movie, isRowCard }) => {
  const { Title, Year, imdbID, Poster, Type } = movie;
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const [imgError, setImgError] = useState(false);
  
  const hasPoster = Poster && Poster !== 'N/A' && !imgError;
  const favorite = isFavorite(imdbID);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <Link to={`/movie/${imdbID}`} className={`group block relative ${isRowCard ? '' : 'h-full'}`}>
      <div className={`bg-surface rounded-md overflow-hidden transition-all duration-300 ${isRowCard ? 'group-hover:scale-110 group-hover:z-50 origin-center shadow-lg relative' : 'border border-gray-800 h-full flex flex-col group-hover:-translate-y-2 group-hover:shadow-[0_8px_30px_rgb(229,9,20,0.15)] group-hover:border-primary/50'}`}>
        
        {/* Poster */}
        <div className={`relative w-full overflow-hidden bg-zinc-900 ${isRowCard ? 'aspect-[2/3]' : 'aspect-[2/3]'}`}>
          {hasPoster ? (
            <img 
              src={Poster} 
              alt={Title} 
              className="w-full h-full object-cover transition-transform duration-500"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-600">
              <span className="text-sm px-2 text-center">{Title}</span>
            </div>
          )}
          
          {/* Netflix style hover overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
            <div className="flex items-center gap-2 mb-2 translate-y-4 group-hover:translate-y-0 transition-transform">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Play className="w-4 h-4 fill-black text-black ml-0.5" />
              </button>
              <button 
                onClick={handleFavoriteClick}
                className="w-8 h-8 border-2 border-gray-400 bg-black/50 rounded-full flex items-center justify-center hover:border-white hover:bg-black/80 transition-all"
              >
                {favorite ? (
                  <Heart className="w-4 h-4 fill-primary text-primary" />
                ) : (
                  <Plus className="w-4 h-4 text-white" />
                )}
              </button>
              <div className="w-8 h-8 border-2 border-gray-400 bg-black/50 rounded-full flex items-center justify-center hover:border-white hover:bg-black/80 transition-all ml-auto">
                 <Info className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="text-white text-sm font-bold truncate">{Title}</div>
            <div className="text-green-500 font-semibold text-xs mt-1">{Year} • <span className="capitalize text-gray-300">{Type}</span></div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
