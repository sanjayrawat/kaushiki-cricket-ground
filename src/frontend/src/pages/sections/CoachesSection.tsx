import { Badge } from "@/components/ui/badge";
import type { Coach } from "@/types/index";

const coaches: Coach[] = [
  {
    name: "Mohd Ikrar",
    title: "Head Coach",
    certification: "BCCI & ICC Certified Coach",
    image: "/assets/generated/coach-ikrar.dim_400x500.jpg",
  },
  {
    name: "Himanshu Chauhan",
    title: "Cricket Coach",
    certification: "Certified Cricket Coach",
    image: "/assets/generated/coach-himanshu.dim_400x500.jpg",
  },
];

export function CoachesSection() {
  return (
    <section
      id="coaches"
      className="py-20 md:py-28 bg-muted/30"
      data-ocid="coaches.section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <Badge className="bg-accent/15 text-accent border-accent/30 mb-4 font-semibold uppercase tracking-wider text-xs">
            Expert Coaching
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            Meet Our Expert Coaches
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Learn from certified professionals who have shaped careers at the
            state and national level.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center max-w-3xl mx-auto">
          {coaches.map((coach, i) => (
            <div
              key={coach.name}
              className="bg-card border border-border rounded-2xl overflow-hidden shadow-elevation hover:shadow-card hover:border-primary/40 transition-smooth group flex-1 max-w-sm w-full"
              data-ocid={`coaches.item.${i + 1}`}
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={coach.image}
                  alt={`${coach.name}, ${coach.certification}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge className="bg-accent/90 text-accent-foreground border-0 text-xs font-semibold mb-2">
                    {coach.certification}
                  </Badge>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground text-xl mb-0.5">
                  {coach.name}
                </h3>
                <p className="text-muted-foreground text-sm">{coach.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
