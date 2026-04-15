import { Badge } from "@/components/ui/badge";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "Village Manglar, Ramnagar, Nainital, Uttarakhand – 244715",
    href: "https://maps.google.com/?q=Ramnagar+Nainital+Uttarakhand",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 12345 67890",
    href: "tel:+911234567890",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@kaushikicricket.in",
    href: "mailto:info@kaushikicricket.in",
  },
  {
    icon: Clock,
    label: "Ground Hours",
    value: "6:00 AM – 8:00 PM (All Days)",
    href: undefined,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-muted/30"
      data-ocid="contact.section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <Badge className="bg-primary/15 text-primary border-primary/30 mb-4 font-semibold uppercase tracking-wider text-xs">
            Contact
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            Location & Contact
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Find us in the heart of Ramnagar. Reach out to plan your visit or
            enquire about booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="space-y-4">
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 bg-card border border-border rounded-xl p-5 shadow-subtle hover:border-primary/30 transition-smooth"
                data-ocid={`contact.detail.${label.toLowerCase().replace(/\s+/g, "_")}`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-foreground text-sm font-medium hover:text-primary transition-smooth break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-foreground text-sm font-medium">
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div
            className="rounded-2xl overflow-hidden border border-border shadow-elevation bg-card aspect-[4/3]"
            data-ocid="contact.map"
          >
            <a
              href="https://maps.google.com/?q=Village+Manglar+Ramnagar+Nainital+Uttarakhand+244715"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full relative group"
              aria-label="View Kaushiki Cricket Ground on Google Maps"
            >
              {/* Decorative map placeholder */}
              <div className="w-full h-full bg-muted flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/40 flex items-center justify-center">
                      <MapPin
                        className="w-6 h-6 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary rounded-full border-2 border-card animate-pulse" />
                </div>
                <div className="text-center px-6">
                  <p className="font-display font-bold text-foreground text-sm mb-1">
                    Kaushiki Cricket Ground
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Village Manglar, Ramnagar, Nainital
                  </p>
                  <p className="text-primary text-xs mt-2 font-medium group-hover:underline">
                    View on Google Maps →
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
