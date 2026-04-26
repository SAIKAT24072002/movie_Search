import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import TypeFilter from '../components/TypeFilter';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import HeroBillboard from '../components/HeroBillboard';
import MovieRow from '../components/MovieRow';
import { searchMovies } from '../services/omdb';

const Home = () => {
  const [query, setQuery] = useState(''); // Empty query shows Netflix browse mode
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovies = async (searchQuery, searchType, searchPage) => {
    if (!searchQuery) {
      setMovies([]);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    const result = await searchMovies(searchQuery, searchType, searchPage);
    
    if (result.Response === 'True') {
      setMovies(result.Search);
      setTotalResults(parseInt(result.totalResults, 10));
    } else {
      setMovies([]);
      setTotalResults(0);
      setError(result.Error || 'Something went wrong.');
    }
    
    setIsLoading(false);
  };

  useEffect(() => {
    fetchMovies(query, type, page);
  }, [query, type, page]);

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    setPage(1);
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSearchMode = query.length > 0;

  return (
    <div className="animate-in fade-in duration-500 pb-12 -mt-16">
      
      {!isSearchMode && <HeroBillboard />}

      <div className={`px-4 sm:px-8 lg:px-16 ${!isSearchMode ? '-mt-16 relative z-20' : 'pt-24'}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface/80 backdrop-blur-md p-4 rounded-xl border border-gray-800 shadow-2xl mb-8">
          <div className="w-full sm:flex-1">
            <SearchBar onSearch={handleSearch} initialQuery={query} />
          </div>
          <div className="w-full sm:w-auto">
            <TypeFilter currentType={type} onTypeChange={handleTypeChange} />
          </div>
        </div>

        {isSearchMode ? (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">Search Results for "{query}"</h2>
            <div className="min-h-[400px]">
              <MovieGrid movies={movies} isLoading={isLoading} error={error} />
            </div>

            {!isLoading && !error && movies.length > 0 && (
              <Pagination 
                currentPage={page} 
                totalResults={totalResults} 
                onPageChange={handlePageChange} 
              />
            )}
          </>
        ) : (
          <div className="space-y-8 mt-12 pb-20">
            <MovieRow title="Trending Now" fetchQuery="Marvel" type={type} />
            <MovieRow title="Action Thrillers" fetchQuery="Batman" type={type} />
            <MovieRow title="Sci-Fi Adventures" fetchQuery="Star Wars" type={type} />
            <MovieRow title="Magical Worlds" fetchQuery="Harry Potter" type={type} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
