import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import GenreFilter from "@/components/GenreFilter";
import MovieSection from "@/components/MovieSection";
import Footer from "@/components/Footer";
import { nowShowingMovies, upcomingMovies, trendingMovies } from "@/data/movies";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Main Content with padding for fixed navbar */}
      <main className="pt-28 md:pt-32">
        <HeroCarousel />
        <GenreFilter />
        <MovieSection title="Now Showing" movies={nowShowingMovies} />
        <MovieSection title="Trending Now" movies={trendingMovies} />
        <MovieSection title="Coming Soon" movies={upcomingMovies} />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
