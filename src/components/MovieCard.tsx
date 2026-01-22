import { Star } from "lucide-react";
import { useState } from "react";
import { Movie } from "@/hooks/useMovies";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import BookingModal from "./BookingModal";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBookNow = () => {
    if (!user) {
      navigate("/auth");
      return;
    }
    setShowBookingModal(true);
  };

  return (
    <>
      <div className="movie-card group cursor-pointer">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
          <img
            src={movie.poster_url || "https://via.placeholder.com/300x450"}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          
          {/* Hover Overlay */}
          <div className="movie-card-overlay flex flex-col justify-end p-4">
            {movie.is_available ? (
              <button 
                onClick={handleBookNow}
                className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0"
              >
                Book Now
              </button>
            ) : (
              <div className="w-full py-2.5 rounded-lg bg-secondary text-center text-muted-foreground font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Coming Soon
              </div>
            )}
          </div>

          {/* Rating Badge */}
          {movie.rating && movie.rating > 0 && (
            <div className="absolute top-3 right-3">
              <div className="rating-badge">
                <Star className="w-3.5 h-3.5 fill-current" />
                {movie.rating}
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-3 space-y-1">
          <h3 className="font-semibold text-foreground text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {movie.votes && movie.votes !== "0" ? `${movie.votes} Votes` : "Coming Soon"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {movie.genres?.slice(0, 2).map((genre) => (
              <span key={genre} className="text-xs text-muted-foreground">
                {genre}
              </span>
            ))}
            {movie.language && (
              <span className="text-xs text-muted-foreground">• {movie.language}</span>
            )}
          </div>
        </div>
      </div>

      <BookingModal
        movie={movie}
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
      />
    </>
  );
};

export default MovieCard;
