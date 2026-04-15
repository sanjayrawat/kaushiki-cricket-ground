import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, Clock, Users } from "lucide-react";

const bookingOptions = [
  {
    icon: CalendarDays,
    title: "Ground Booking",
    description:
      "Book the full ground for match days, practice sessions, or tournaments.",
    price: "From ₹2,500 / session",
    highlight: false,
  },
  {
    icon: Users,
    title: "Net Practice",
    description:
      "Reserve individual or group net lanes with ball supply and optional coaching.",
    price: "From ₹500 / hour",
    highlight: true,
  },
  {
    icon: Clock,
    title: "Academy Enrollment",
    description:
      "Join our structured academy program with weekly sessions and expert guidance.",
    price: "Monthly & quarterly plans",
    highlight: false,
  },
];

export function BookingSection() {
  return (
    <section
      id="booking"
      className="py-20 md:py-28 bg-secondary text-secondary-foreground relative overflow-hidden"
      data-ocid="booking.section"
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <Badge className="bg-accent/20 text-accent border-accent/40 mb-4 font-semibold uppercase tracking-wider text-xs">
            Booking
          </Badge>
          <h2 className="font-display font-bold text-secondary-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            Ready to Play?{" "}
            <span className="text-gradient">Book Your Session Today</span>
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-xl mx-auto">
            Simple booking options for individuals, teams, and academies. Reach
            out via phone or email to secure your slot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {bookingOptions.map((option, i) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                className={`rounded-xl p-6 border transition-smooth ${
                  option.highlight
                    ? "bg-primary text-primary-foreground border-primary/60 shadow-elevation scale-105"
                    : "bg-card/10 border-foreground/10 hover:bg-card/20"
                }`}
                data-ocid={`booking.option.${i + 1}`}
              >
                <Icon
                  className={`w-8 h-8 mb-4 ${option.highlight ? "text-primary-foreground" : "text-primary"}`}
                  aria-hidden="true"
                />
                <h3
                  className={`font-display font-bold text-lg mb-2 ${option.highlight ? "text-primary-foreground" : "text-secondary-foreground"}`}
                >
                  {option.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-4 ${option.highlight ? "text-primary-foreground/80" : "text-secondary-foreground/60"}`}
                >
                  {option.description}
                </p>
                <span
                  className={`text-xs font-semibold uppercase tracking-wide ${option.highlight ? "text-primary-foreground/70" : "text-accent"}`}
                >
                  {option.price}
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="tel:+911234567890"
            className="inline-block"
            data-ocid="booking.call_button"
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base px-10 py-6 shadow-elevation transition-smooth"
            >
              📞 Call to Book Now
            </Button>
          </a>
          <p className="text-secondary-foreground/50 text-sm mt-4">
            Or email us at info@kaushikicricket.in
          </p>
        </div>
      </div>
    </section>
  );
}
