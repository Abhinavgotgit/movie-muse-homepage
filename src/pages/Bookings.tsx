import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Ticket, CreditCard } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useBookings } from "@/hooks/useBookings";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Bookings = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();

  // Fetch movie details for bookings
  const { data: movies } = useQuery({
    queryKey: ["booking-movies", bookings?.map(b => b.movie_id)],
    queryFn: async () => {
      if (!bookings || bookings.length === 0) return {};
      
      const movieIds = [...new Set(bookings.map(b => b.movie_id))];
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .in("id", movieIds);
      
      if (error) throw error;
      
      // Create a map for easy lookup
      const movieMap: Record<string, typeof data[0]> = {};
      data?.forEach(movie => {
        movieMap[movie.id] = movie;
      });
      return movieMap;
    },
    enabled: !!bookings && bookings.length > 0,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  if (authLoading || bookingsLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-28 md:pt-32 container mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-secondary rounded" />
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-secondary rounded-xl" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/20 text-green-500";
      case "pending":
        return "bg-yellow-500/20 text-yellow-500";
      case "failed":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-28 md:pt-32 pb-12 container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Bookings</h1>

        {!bookings || bookings.length === 0 ? (
          <div className="text-center py-16">
            <Ticket className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Bookings Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't booked any movies yet. Start exploring!
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const movie = movies?.[booking.movie_id];
              return (
                <div
                  key={booking.id}
                  className="bg-card border border-border rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-4"
                >
                  {/* Movie Poster */}
                  <div className="w-full md:w-24 h-36 md:h-36 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={movie?.poster_url || "https://via.placeholder.com/100x150"}
                      alt={movie?.title || "Movie"}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Booking Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-foreground truncate">
                        {movie?.title || "Movie"}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.payment_status)}`}>
                        {booking.payment_status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(booking.booking_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{booking.show_time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Ticket className="w-4 h-4" />
                        <span>{booking.seats} {booking.seats === 1 ? "Seat" : "Seats"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground font-semibold">
                        <CreditCard className="w-4 h-4" />
                        <span>₹{booking.total_amount}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Booking ID: <span className="font-mono">{booking.id.slice(0, 8).toUpperCase()}</span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Bookings;
