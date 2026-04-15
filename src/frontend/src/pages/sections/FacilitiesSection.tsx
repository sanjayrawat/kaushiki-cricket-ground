import { Badge } from "@/components/ui/badge";
import type { Facility } from "@/types/index";

const facilities: Facility[] = [
  {
    icon: "🏏",
    title: "Impeccable Pitches",
    description:
      "Competition-grade turf pitches prepared to match international standards for Ranji Trophy and state-level fixtures.",
  },
  {
    icon: "🥅",
    title: "High-Performance Nets",
    description:
      "Multiple practice lanes with grass and artificial surfaces, ideal for batsmen and bowlers of all skill levels.",
  },
  {
    icon: "🅿️",
    title: "Ample Parking",
    description:
      "Spacious, well-lit parking facilities to accommodate teams, coaches, supporters, and event staff comfortably.",
  },
  {
    icon: "🌿",
    title: "Expansive Greenery",
    description:
      "Surrounded by the breathtaking natural beauty of Uttarakhand — a serene and inspiring environment to play cricket.",
  },
  {
    icon: "👥",
    title: "Expert Coaching",
    description:
      "BCCI and ICC certified coaches delivering structured training programs, personalized feedback, and tactical guidance.",
  },
  {
    icon: "📊",
    title: "Rational Scoring",
    description:
      "Dedicated scoreboard and digital scoring infrastructure for accurate match statistics and live updates.",
  },
  {
    icon: "🏠",
    title: "Spectator Stands",
    description:
      "Covered and open viewing areas ensuring spectators enjoy a comfortable and unobstructed view of the action.",
  },
  {
    icon: "🌱",
    title: "Sustainable Grounds",
    description:
      "Eco-conscious ground management with water conservation systems and organic turf maintenance for lasting quality.",
  },
];

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-20 md:py-28 bg-background"
      data-ocid="facilities.section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <Badge className="bg-primary/15 text-primary border-primary/30 mb-4 font-semibold uppercase tracking-wider text-xs">
            Facilities
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            State-of-the-Art Facilities
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every amenity crafted for the serious cricketer — from world-class
            playing surfaces to expert support infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facilities.map((facility, i) => (
            <div
              key={facility.title}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-card transition-smooth group"
              data-ocid={`facilities.item.${i + 1}`}
            >
              <div className="text-3xl mb-3" aria-hidden="true">
                {facility.icon}
              </div>
              <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide mb-2 group-hover:text-primary transition-smooth">
                {facility.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
