import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { searchMovies } from '../services/omdb';

const MovieRow = ({ title, fetchQuery, type = '' }) => {
  const [movies, setMovies] = useState([]);
  const rowRef = useRef(null);

  useEffect(() => {
    const fetchRowData = async () => {
      const data = await searchMovies(fetchQuery, type);
      if (data && data.Response === 'True') {
        setMovies(data.Search);
      }
    };
    fetchRowData();
  }, [fetchQuery]);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="py-4">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 px-4 sm:px-8 lg:px-16">
        {title}
      </h2>
      <div className="relative group">
        <button 
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <div 
          ref={rowRef}
          className="flex overflow-x-scroll hide-scrollbar px-4 sm:px-8 lg:px-16 gap-4 pb-8 pt-4"
        >
          {movies.map((movie) => (
            <div key={movie.imdbID} className="flex-none w-[160px] md:w-[200px] lg:w-[240px]">
              <MovieCard movie={movie} isRowCard />
            </div>
          ))}
        </div>

        <button 
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
