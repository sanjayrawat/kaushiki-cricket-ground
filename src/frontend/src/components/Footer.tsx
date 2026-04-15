import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Coaches", href: "#coaches" },
  { label: "Academy", href: "#academy" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-card flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-primary-foreground"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    d="M7 12 Q12 7 17 12 Q12 17 7 12Z"
                    fill="currentColor"
                    stroke="none"
                    opacity="0.5"
                  />
                  <line x1="12" y1="3" x2="12" y2="21" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-display font-bold text-foreground tracking-tight leading-none">
                  Kaushiki
                </span>
                <span className="block text-xs text-muted-foreground leading-none mt-0.5">
                  Cricket Ground
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Where Passion Meets Performance. Premier cricket facility in the
              heart of Uttarakhand, home to Ranji Trophy matches.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-muted/50 hover:bg-primary/20 hover:text-primary flex items-center justify-center text-muted-foreground transition-smooth"
                  data-ocid={`footer.social.${label.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-display font-semibold text-foreground uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                    data-ocid={`footer.link.${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-display font-semibold text-foreground uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-primary mt-0.5">📍</span>
                <span>
                  Village Manglar, Ramnagar,
                  <br />
                  Nainital, Uttarakhand – 244715
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">📞</span>
                <a
                  href="tel:+911234567890"
                  className="hover:text-primary transition-smooth"
                >
                  +91 12345 67890
                </a>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">✉️</span>
                <a
                  href="mailto:info@kaushikicricket.in"
                  className="hover:text-primary transition-smooth break-all"
                >
                  info@kaushikicricket.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© {year} Kaushiki Cricket Ground. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
