import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const programHighlights = [
  "Structured batting, bowling & fielding drills",
  "Video analysis and performance tracking",
  "Fitness and conditioning training",
  "Match simulation and tactical coaching",
  "Participation in tournaments and leagues",
  "Direct mentorship by BCCI-certified coaches",
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function AcademySection() {
  return (
    <section
      id="academy"
      className="py-20 md:py-28 bg-background"
      data-ocid="academy.section"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-elevation aspect-[16/10] order-last lg:order-first">
            <img
              src="/assets/generated/cricket-academy.dim_800x500.jpg"
              alt="Kaushiki Cricket Academy training session"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-flex items-center gap-2 bg-primary/90 text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full">
                🏆 Professional Training Environment
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <Badge className="bg-primary/15 text-primary border-primary/30 mb-4 font-semibold uppercase tracking-wider text-xs">
              Academy
            </Badge>
            <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-5">
              Kaushiki Cricket Academy
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Leading talent development and structured training programs. Our
              academy provides a comprehensive pathway for aspiring cricketers
              from grassroots to competitive level.
            </p>

            <ul className="space-y-3 mb-8">
              {programHighlights.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3"
                  data-ocid={`academy.highlight.${i + 1}`}
                >
                  <CheckCircle2
                    className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-foreground text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              onClick={() => scrollTo("contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-smooth"
              data-ocid="academy.explore_button"
            >
              Explore Academy Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
