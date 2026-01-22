import { useState } from "react";
import { X, Clock, Users, CreditCard, Loader2, Check } from "lucide-react";
import { Movie } from "@/hooks/useMovies";
import { useCreateBooking, useUpdateBookingPayment } from "@/hooks/useBookings";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
}

const showTimes = ["10:00 AM", "1:30 PM", "4:00 PM", "7:00 PM", "10:30 PM"];
const TICKET_PRICE = 250; // Price per ticket in INR

type BookingStep = "select" | "payment" | "success";

const BookingModal = ({ movie, isOpen, onClose }: BookingModalProps) => {
  const [step, setStep] = useState<BookingStep>("select");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [seats, setSeats] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const createBooking = useCreateBooking();
  const updatePayment = useUpdateBookingPayment();
  const { toast } = useToast();

  const totalAmount = seats * TICKET_PRICE;

  const handleProceedToPayment = () => {
    if (!selectedTime) {
      toast({
        title: "Select Show Time",
        description: "Please select a show time to continue.",
        variant: "destructive",
      });
      return;
    }
    setStep("payment");
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      // Create the booking
      const booking = await createBooking.mutateAsync({
        movie_id: movie.id,
        show_time: selectedTime,
        seats,
        total_amount: totalAmount,
      });

      // Simulate payment processing delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Update payment status to paid
      await updatePayment.mutateAsync({
        bookingId: booking.id,
        status: "paid",
      });

      // Mock email notification - show toast
      toast({
        title: "📧 Booking Confirmation Sent!",
        description: `Your booking for ${movie.title} has been confirmed. Check your email for details.`,
      });

      setStep("success");
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setStep("select");
    setSelectedTime("");
    setSeats(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="relative h-32 overflow-hidden">
          <img
            src={movie.poster_url || "https://via.placeholder.com/500x300"}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4">
            <h2 className="text-xl font-bold text-foreground">{movie.title}</h2>
            <p className="text-sm text-muted-foreground">{movie.duration} • {movie.language}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === "select" && (
            <>
              {/* Show Times */}
              <div className="mb-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-3">
                  <Clock className="w-5 h-5 text-primary" />
                  Select Show Time
                </h3>
                <div className="flex flex-wrap gap-2">
                  {showTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        selectedTime === time
                          ? "gradient-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seats */}
              <div className="mb-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-3">
                  <Users className="w-5 h-5 text-primary" />
                  Number of Seats
                </h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setSeats(Math.max(1, seats - 1))}
                    className="w-10 h-10 rounded-lg bg-secondary text-foreground font-bold hover:bg-muted transition-colors"
                  >
                    -
                  </button>
                  <span className="text-2xl font-bold text-foreground w-12 text-center">
                    {seats}
                  </span>
                  <button
                    onClick={() => setSeats(Math.min(10, seats + 1))}
                    className="w-10 h-10 rounded-lg bg-secondary text-foreground font-bold hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg mb-6">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="text-2xl font-bold text-foreground">₹{totalAmount}</span>
              </div>

              {/* Proceed Button */}
              <button
                onClick={handleProceedToPayment}
                className="w-full py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Proceed to Payment
              </button>
            </>
          )}

          {step === "payment" && (
            <>
              <div className="mb-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-3">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Payment Details
                </h3>
                <div className="space-y-3 p-4 bg-secondary rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Movie</span>
                    <span className="text-foreground font-medium">{movie.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Show Time</span>
                    <span className="text-foreground font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Seats</span>
                    <span className="text-foreground font-medium">{seats}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="text-foreground font-semibold">Total</span>
                    <span className="text-xl font-bold text-foreground">₹{totalAmount}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground text-center mb-6">
                This is a mock payment. Click below to simulate a successful payment.
              </p>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>Pay ₹{totalAmount}</>
                )}
              </button>

              <button
                onClick={() => setStep("select")}
                disabled={isProcessing}
                className="w-full mt-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back
              </button>
            </>
          )}

          {step === "success" && (
            <div className="text-center py-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
                <Check className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h3>
              <p className="text-muted-foreground mb-6">
                Your tickets for {movie.title} at {selectedTime} have been booked successfully.
              </p>
              <div className="p-4 bg-secondary rounded-lg mb-6 text-left">
                <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
                <p className="text-foreground font-mono">BMS-{Date.now().toString(36).toUpperCase()}</p>
              </div>
              <button
                onClick={handleClose}
                className="w-full py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
