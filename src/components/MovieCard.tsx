import { Star } from "lucide-react";

interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  votes: string;
  genres: string[];
  language: string;
}

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <div className="movie-card group cursor-pointer">
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        
        {/* Hover Overlay */}
        <div className="movie-card-overlay flex flex-col justify-end p-4">
          <button className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
            Book Now
          </button>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3">
          <div className="rating-badge">
            <Star className="w-3.5 h-3.5 fill-current" />
            {movie.rating}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-semibold text-foreground text-lg line-clamp-1 group-hover:text-primary transition-colors">
          {movie.title}
        </h3>
        <p className="text-sm text-muted-foreground">{movie.votes} Votes</p>
        <div className="flex flex-wrap gap-1.5">
          {movie.genres.slice(0, 2).map((genre) => (
            <span key={genre} className="text-xs text-muted-foreground">
              {genre}
            </span>
          ))}
          <span className="text-xs text-muted-foreground">• {movie.language}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
