import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Users, Film, Award, Heart, Plus, Play } from 'lucide-react';
import { getMovieDetails } from '../services/omdb';
import { useFavorites } from '../context/FavoritesContext';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);
  
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      const data = await getMovieDetails(id);
      
      if (data && data.Response === 'True') {
        setMovie(data);
      } else {
        setError(data?.Error || 'Failed to load movie details.');
      }
      setIsLoading(false);
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="text-center py-32">
        <p className="text-red-400 text-xl mb-4">{error || 'Movie not found'}</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const favorite = isFavorite(movie.imdbID);

  return (
    <div className="animate-in fade-in duration-500 relative min-h-screen -mt-16 pb-12">
      {/* Background blurred image */}
      {movie.Poster !== 'N/A' && !imgError && (
        <div className="absolute inset-0 z-0 overflow-hidden h-[80vh]">
          <img 
            src={movie.Poster} 
            alt="background" 
            className="w-full h-full object-cover opacity-20 blur-3xl scale-110"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
      )}

      <div className="relative z-10 pt-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> 
          Back
        </Link>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Left Column - Poster */}
          <div className="w-full md:w-1/3 lg:w-1/4 shrink-0">
            <div className="rounded-xl overflow-hidden border border-gray-700 shadow-2xl relative aspect-[2/3]">
              {movie.Poster !== 'N/A' && !imgError ? (
                <img 
                  src={movie.Poster} 
                  alt={movie.Title} 
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full bg-surface flex flex-col items-center justify-center text-gray-500">
                  <Film className="w-20 h-20 mb-4 opacity-30" />
                  <span>No Poster</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="w-full md:w-2/3 lg:w-3/4 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="text-green-500 font-bold">{movie.Year}</span>
                <span className="px-2 py-0.5 bg-gray-800 text-gray-300 rounded text-sm border border-gray-700">
                  {movie.Rated}
                </span>
                <span className="text-gray-300 text-sm">{movie.Runtime}</span>
                <span className="text-gray-400 text-sm border border-gray-600 px-2 py-0.5 rounded-sm capitalize">
                  {movie.Type}
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-2 leading-tight">
                {movie.Title}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-md hover:bg-white/80 transition-colors">
                <Play className="w-5 h-5 fill-black" /> Play
              </button>
              <button 
                onClick={() => toggleFavorite(movie)}
                className="w-12 h-12 border-2 border-gray-400 bg-black/50 rounded-full flex items-center justify-center hover:border-white hover:bg-black/80 transition-all"
                title={favorite ? "Remove from Favorites" : "Add to Favorites"}
              >
                {favorite ? (
                  <Heart className="w-5 h-5 fill-primary text-primary" />
                ) : (
                  <Plus className="w-6 h-6 text-white" />
                )}
              </button>
            </div>

            <p className="text-gray-200 text-lg leading-relaxed max-w-3xl">
              {movie.Plot}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <p><span className="text-gray-500">Starring:</span> <span className="text-gray-300">{movie.Actors}</span></p>
                <p><span className="text-gray-500">Director:</span> <span className="text-gray-300">{movie.Director}</span></p>
                <p><span className="text-gray-500">Genre:</span> <span className="text-gray-300">{movie.Genre}</span></p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">IMDb:</span> 
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-gray-300 font-bold">{movie.imdbRating}</span>
                </div>
                {movie.Metascore !== 'N/A' && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Metascore:</span> 
                    <span className="px-2 py-0.5 bg-green-600 text-white font-bold rounded-sm text-xs">{movie.Metascore}</span>
                  </div>
                )}
                {movie.Awards !== 'N/A' && (
                  <p className="text-yellow-500 italic">"{movie.Awards}"</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
