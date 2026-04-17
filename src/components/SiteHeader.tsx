import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/players", label: "Players" },
  { to: "/program", label: "Program" },
  { to: "/media", label: "Media" },
  { to: "/parents", label: "Parents" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 md:h-20 items-center justify-between">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-display uppercase tracking-wider text-sm text-muted-foreground hover:text-foreground transition-colors relative py-2"
              activeProps={{
                className:
                  "font-display uppercase tracking-wider text-sm text-foreground relative py-2 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold",
              }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/support"
            className="hidden sm:inline-flex items-center justify-center font-display uppercase tracking-wider text-xs px-5 py-2.5 bg-gold text-gold-foreground hover:opacity-90 transition-opacity"
          >
            Support
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/5 bg-background/95 backdrop-blur-xl">
          <div className="container-page py-6 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display uppercase tracking-wider text-base text-muted-foreground py-3 border-b border-white/5"
                activeProps={{
                  className:
                    "font-display uppercase tracking-wider text-base text-gold py-3 border-b border-white/5",
                }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="font-display uppercase tracking-wider text-base text-muted-foreground py-3 border-b border-white/5"
            >
              Contact
            </Link>
            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center font-display uppercase tracking-wider text-sm px-5 py-3 bg-gold text-gold-foreground"
            >
              Support the Program
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
