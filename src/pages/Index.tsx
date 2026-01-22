import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import GenreFilter from "@/components/GenreFilter";
import MovieSection from "@/components/MovieSection";
import Footer from "@/components/Footer";
import { useAvailableMovies, useUpcomingMovies } from "@/hooks/useMovies";

const Index = () => {
  const { data: availableMovies, isLoading: loadingAvailable } = useAvailableMovies();
  const { data: upcomingMovies, isLoading: loadingUpcoming } = useUpcomingMovies();

  // Split available movies into "now showing" and "trending"
  const nowShowingMovies = availableMovies?.slice(0, 5) || [];
  const trendingMovies = availableMovies?.slice(5, 10) || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Main Content with padding for fixed navbar */}
      <main className="pt-28 md:pt-32">
        <HeroCarousel movies={availableMovies || []} />
        <GenreFilter />
        <MovieSection 
          title="Now Showing" 
          movies={nowShowingMovies} 
          isLoading={loadingAvailable} 
        />
        <MovieSection 
          title="Trending Now" 
          movies={trendingMovies} 
          isLoading={loadingAvailable} 
        />
        <MovieSection 
          title="Coming Soon" 
          movies={upcomingMovies || []} 
          isLoading={loadingUpcoming} 
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
