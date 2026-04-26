import MovieCard from './MovieCard';
import { Loader2 } from 'lucide-react';

const MovieGrid = ({ movies, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-gray-400">Loading cinematic experiences...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-8 text-center max-w-2xl mx-auto mt-10">
        <p className="text-red-400 font-medium text-lg">{error}</p>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return null; // Will show default state in Home page
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;
