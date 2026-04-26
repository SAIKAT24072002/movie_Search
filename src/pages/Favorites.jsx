import { useFavorites } from '../context/FavoritesContext';
import MovieGrid from '../components/MovieGrid';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="pt-24 px-4 sm:px-8 lg:px-16 animate-in fade-in duration-500 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-8">My List</h1>
      
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-gray-500 py-20">
          <p className="text-xl">You haven't added any favorites yet.</p>
          <p className="mt-2">Discover movies and series and add them to your list!</p>
        </div>
      ) : (
        <MovieGrid movies={favorites} isLoading={false} error={null} />
      )}
    </div>
  );
};

export default Favorites;
