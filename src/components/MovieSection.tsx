import { ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import { Movie } from "@/hooks/useMovies";

interface MovieSectionProps {
  title: string;
  movies: Movie[];
  isLoading?: boolean;
}

const MovieSection = ({ title, movies, isLoading }: MovieSectionProps) => {
  if (isLoading) {
    return (
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="h-8 w-48 bg-secondary rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[2/3] bg-secondary rounded-xl animate-pulse" />
                <div className="h-4 bg-secondary rounded animate-pulse" />
                <div className="h-3 bg-secondary rounded w-2/3 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">{title}</h2>
          <button className="flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
            See All
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {movies.map((movie, index) => (
            <div
              key={movie.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieSection;
