import logo from "@/assets/demora-logo.jpeg";
import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="relative h-10 w-10 overflow-hidden rounded-sm ring-1 ring-white/10">
        <img src={logo} alt="D'Emora Basketball Academy" className="h-full w-full object-cover" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-display font-bold uppercase tracking-wider text-sm text-foreground">
            D'Emora
          </div>
          <div className="font-display uppercase tracking-[0.2em] text-[0.6rem] text-gold">
            Basketball Academy
          </div>
        </div>
      )}
    </Link>
  );
}
