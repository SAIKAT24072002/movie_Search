import { Play, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroBillboard = () => {
  // Hardcoded featured movie for the billboard (Inception)
  const featured = {
    id: "tt1375666",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
    image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg" // Note: OMDB mostly provides posters. For a real netflix clone you'd want a backdrop API like TMDB, but we use OMDB per requirements.
  };

  return (
    <div className="relative h-[70vh] w-full bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={featured.image} 
          alt={featured.title} 
          className="w-full h-full object-cover object-top opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-[20%] left-0 w-full px-4 sm:px-8 lg:px-16">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl">
            {featured.title}
          </h1>
          <p className="text-lg text-gray-200 drop-shadow-md line-clamp-3">
            {featured.description}
          </p>
          <div className="flex items-center gap-4 pt-4">
            <Link 
              to={`/movie/${featured.id}`}
              className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-md hover:bg-white/80 transition-colors"
            >
              <Play className="w-5 h-5 fill-black" /> Play
            </Link>
            <Link 
              to={`/movie/${featured.id}`}
              className="flex items-center gap-2 px-8 py-3 bg-gray-500/50 text-white font-bold rounded-md hover:bg-gray-500/70 transition-colors backdrop-blur-sm"
            >
              <Info className="w-5 h-5" /> More Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBillboard;
