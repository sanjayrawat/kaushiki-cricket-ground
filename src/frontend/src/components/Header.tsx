import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { NavLink } from "@/types/index";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Coaches", href: "#coaches" },
  { label: "Academy", href: "#academy" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-subtle"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 group cursor-pointer"
          data-ocid="header.logo"
          aria-label="Kaushiki Cricket Ground home"
        >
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
            <span className="block text-sm font-display font-bold text-foreground tracking-tight leading-none group-hover:text-primary transition-colors">
              Kaushiki
            </span>
            <span className="block text-xs text-muted-foreground leading-none mt-0.5">
              Cricket Ground
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-smooth"
              data-ocid={`header.nav.${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => scrollTo("#booking")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-card transition-smooth"
            data-ocid="header.book_now_button"
          >
            Book Now
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground"
              aria-label="Open navigation menu"
              data-ocid="header.menu_button"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-card border-l border-border w-72 p-0"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 text-primary-foreground"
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
                <span className="font-display font-bold text-foreground text-sm">
                  Kaushiki Cricket
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                data-ocid="header.close_button"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <nav
              className="flex flex-col p-4 gap-1"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                    setOpen(false);
                  }}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
                  data-ocid={`header.mobile_nav.${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 px-2">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  onClick={() => {
                    scrollTo("#booking");
                    setOpen(false);
                  }}
                  data-ocid="header.mobile_book_button"
                >
                  Book Now
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
