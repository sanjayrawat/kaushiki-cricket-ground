import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, Trophy } from "lucide-react";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/cricket-ground-hero.dim_1600x900.jpg')",
        }}
        aria-hidden="true"
      />
      {/* Overlay */}
      <div className="hero-overlay" aria-hidden="true" />
      {/* Gradient bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-16">
        {/* Ranji Trophy Badge */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <Badge
            className="bg-accent/20 border border-accent/40 text-accent px-4 py-2 text-sm font-semibold flex items-center gap-2"
            data-ocid="hero.ranji_badge"
          >
            <Trophy className="w-4 h-4" />
            Recently Hosted Ranji Trophy Matches
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-foreground text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight mb-6 animate-slide-in-up">
          Experience Cricket{" "}
          <span className="text-gradient">At Its Finest</span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-in font-body">
          Where Passion Meets Performance — World-Class Facilities for the
          Modern Cricketer.
          <br />
          <span className="text-muted-foreground text-base">
            Ramnagar, Nainital, Uttarakhand
          </span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <Button
            size="lg"
            onClick={() => scrollTo("booking")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 py-6 shadow-elevation transition-smooth"
            data-ocid="hero.book_now_button"
          >
            Book Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("about")}
            className="border-foreground/30 text-foreground hover:bg-foreground/10 font-semibold text-base px-8 py-6 transition-smooth"
            data-ocid="hero.learn_more_button"
          >
            Learn More
          </Button>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/50 hover:text-primary transition-smooth animate-bounce"
          aria-label="Scroll to about section"
          data-ocid="hero.scroll_down_button"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
