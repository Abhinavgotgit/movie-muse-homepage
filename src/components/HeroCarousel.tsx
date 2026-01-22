import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Clock } from "lucide-react";
import { Movie } from "@/hooks/useMovies";

interface HeroCarouselProps {
  movies: Movie[];
}

const HeroCarousel = ({ movies }: HeroCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredMovies = movies.slice(0, 3);

  useEffect(() => {
    if (featuredMovies.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  if (featuredMovies.length === 0) {
    return (
      <div className="relative h-[60vh] md:h-[80vh] bg-secondary flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading featured movies...</div>
      </div>
    );
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
  };

  const currentMovie = featuredMovies[currentSlide];

  return (
    <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      {/* Background Image */}
      {featuredMovies.map((movie, index) => (
        <div
          key={movie.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={movie.poster_url || "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80"}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl animate-fade-in" key={currentSlide}>
            <div className="flex items-center gap-3 mb-4">
              {currentMovie.rating && currentMovie.rating > 0 && (
                <span className="rating-badge">
                  <Star className="w-4 h-4 fill-current" />
                  {currentMovie.rating}
                </span>
              )}
              {currentMovie.duration && (
                <span className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4" />
                  {currentMovie.duration}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-3">
              {currentMovie.title}
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-6 line-clamp-2">
              {currentMovie.description || "Experience the magic of cinema"}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {currentMovie.genres?.map((genre) => (
                <span key={genre} className="genre-chip">
                  {genre}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <button className="px-8 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                Book Tickets
              </button>
              <button className="px-8 py-3 rounded-lg bg-secondary text-foreground font-semibold hover:bg-card-hover transition-colors">
                Watch Trailer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors hidden md:block"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors hidden md:block"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {featuredMovies.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-muted-foreground/50 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
