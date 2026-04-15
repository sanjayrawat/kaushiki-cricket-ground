import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Trophy } from "lucide-react";

const highlights = [
  { icon: Trophy, label: "Ranji Trophy Host", color: "text-accent" },
  { icon: MapPin, label: "Ramnagar, Uttarakhand", color: "text-primary" },
  { icon: Star, label: "Premium Cricket Facility", color: "text-accent" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-muted/30"
      data-ocid="about.section"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <Badge className="bg-primary/15 text-primary border-primary/30 mb-4 font-semibold uppercase tracking-wider text-xs">
              About Us
            </Badge>
            <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              About Kaushiki Cricket Ground
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Nestled in the scenic Ramnagar valley of Nainital district,
              Kaushiki Cricket Ground stands as a beacon of cricket excellence
              in Uttarakhand. Our meticulously maintained ground has earned the
              honour of hosting prestigious Ranji Trophy matches, drawing
              state-level talent and professional scouts alike.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              We are more than just a ground — we are a complete cricketing
              ecosystem. From high-performance practice nets to BCCI-certified
              coaching, Kaushiki offers every resource a cricketer needs to
              elevate their game and pursue their dreams at the highest level.
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-3">
              {highlights.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 shadow-subtle"
                >
                  <Icon className={`w-4 h-4 ${color}`} aria-hidden="true" />
                  <span className="text-sm font-medium text-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                stat: "3+",
                label: "Ranji Trophy Matches Hosted",
                accent: true,
              },
              { stat: "5+", label: "Championship Pitches", accent: false },
              { stat: "200+", label: "Trained Cricketers", accent: false },
              { stat: "2", label: "BCCI Certified Coaches", accent: true },
            ].map(({ stat, label, accent }, i) => (
              <div
                key={stat}
                className={`rounded-xl p-6 border ${
                  accent
                    ? "bg-primary/10 border-primary/30"
                    : "bg-card border-border"
                } shadow-subtle flex flex-col justify-center`}
                data-ocid={`about.stat.${i + 1}`}
              >
                <span
                  className={`font-display font-bold text-4xl md:text-5xl ${accent ? "text-primary" : "text-accent"}`}
                >
                  {stat}
                </span>
                <span className="text-muted-foreground text-sm mt-1 leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
