import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import grip from "@/assets/grip.jpg";
import p1 from "@/assets/player-1.jpg";
import p2 from "@/assets/player-2.jpg";
import p3 from "@/assets/player-3.jpg";
import p4 from "@/assets/player-4.jpg";
import { TrendingUp, Ruler, Calendar, Star, Search, X } from "lucide-react";

export const Route = createFileRoute("/players")({
  head: () => ({
    meta: [
      { title: "Players — D'Emora Basketball Academy Roster" },
      {
        name: "description",
        content:
          "Meet the athletes of D'Emora Basketball Academy. Profiles, positions, strengths and measurable development progress.",
      },
      { property: "og:title", content: "D'Emora Players & Roster" },
      {
        property: "og:description",
        content:
          "Profiles of D'Emora's young basketball athletes — built like a professional scouting database.",
      },
      { property: "og:image", content: grip },
      { name: "twitter:image", content: grip },
    ],
  }),
  component: PlayersPage,
});

interface Player {
  name: string;
  jersey: string;
  position: string;
  age: number;
  height: string;
  img: string;
  strengths: string[];
  notes: string;
  progress: { label: string; value: string }[];
}

const PLAYERS: Player[] = [
  {
    name: "Daniel Okonkwo",
    jersey: "07",
    position: "Point Guard",
    age: 16,
    height: "6'1\"",
    img: p1,
    strengths: ["Court Vision", "Pick-and-Roll IQ", "Pull-up Shooting"],
    notes:
      "Elite floor general with composure beyond his age. Reads defensive rotations exceptionally well.",
    progress: [
      { label: "Assist-to-Turnover Ratio", value: "+42%" },
      { label: "3PT Percentage", value: "+18%" },
      { label: "Defensive Rating", value: "+27%" },
    ],
  },
  {
    name: "Ibrahim Musa",
    jersey: "23",
    position: "Shooting Guard",
    age: 15,
    height: "6'3\"",
    img: p2,
    strengths: ["Catch-and-Shoot", "Closeout Defense", "Off-Ball Movement"],
    notes:
      "Pure scorer with an evolving defensive profile. Shooting mechanics fully reconstructed in Q2.",
    progress: [
      { label: "Catch-and-Shoot %", value: "+31%" },
      { label: "Free Throw %", value: "+22%" },
      { label: "Vertical Leap", value: "+4 in" },
    ],
  },
  {
    name: "Amara Eze",
    jersey: "11",
    position: "Wing / Forward",
    age: 17,
    height: "6'0\"",
    img: p3,
    strengths: ["Two-Way Versatility", "Transition Finishing", "Rebounding"],
    notes:
      "Captain material. Plays with maturity, communicates loudly on defense and finishes through contact.",
    progress: [
      { label: "Dribbling Control", value: "+35%" },
      { label: "Defensive Rebounds/Game", value: "+2.4" },
      { label: "Body Composition", value: "+3.5kg lean" },
    ],
  },
  {
    name: "Kelechi Adeyemi",
    jersey: "32",
    position: "Center",
    age: 17,
    height: "6'9\"",
    img: p4,
    strengths: ["Rim Protection", "Post Footwork", "Pick-and-Roll Finishing"],
    notes:
      "Long-armed defensive anchor. Footwork in the post has improved dramatically over six months.",
    progress: [
      { label: "Blocks/Game", value: "+1.8" },
      { label: "Post Efficiency", value: "+29%" },
      { label: "Free Throw %", value: "+15%" },
    ],
  },
];

function getCategory(position: string): "Guards" | "Wings" | "Forwards" | "Centers" {
  const p = position.toLowerCase();
  if (p.includes("guard")) return "Guards";
  if (p.includes("center")) return "Centers";
  if (p.includes("forward")) return "Forwards";
  return "Wings";
}

const FILTERS = ["All", "Guards", "Wings", "Forwards", "Centers"] as const;
type Filter = (typeof FILTERS)[number];

function PlayersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLAYERS.filter((p) => {
      const matchesQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.position.toLowerCase().includes(q) ||
        p.jersey.includes(q);
      const matchesFilter = filter === "All" || getCategory(p.position) === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <>
      <PageHero
        eyebrow="The Roster"
        title="A scouting database built for serious development."
        subtitle="Every D'Emora athlete has a profile, a plan and measurable progress. This is what professional youth development looks like."
        image={grip}
      />

      {/* Search + Filters strip */}
      <section className="py-10 border-b border-white/5">
        <div className="container-page flex flex-col gap-5">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players by name, position or jersey #"
              aria-label="Search players"
              className="w-full bg-surface/60 border border-white/10 focus:border-gold/60 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground pl-11 pr-11 py-3.5 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display uppercase tracking-wider text-xs text-muted-foreground mr-2">
              Filter:
            </span>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-xs font-display uppercase tracking-wider border transition-colors ${
                  filter === f
                    ? "border-gold bg-gold text-gold-foreground"
                    : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Roster grid */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          {filtered.length === 0 ? (
            <div className="text-center py-20 border border-white/5 bg-surface/30">
              <p className="font-display uppercase tracking-wider text-sm text-muted-foreground">
                No players match "{query}"
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter("All");
                }}
                className="mt-4 text-gold hover:underline text-sm font-display uppercase tracking-wider"
              >
                Reset filters
              </button>
            </div>
          ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((p) => (
              <article
                key={p.name}
                className="group relative bg-surface border border-white/5 hover:border-gold/50 transition-all duration-500 overflow-hidden"
              >
                <div className="grid grid-cols-5">
                  <div className="col-span-2 relative aspect-[3/4] bg-background overflow-hidden">
                    <img
                      src={p.img}
                      alt={`Portrait of ${p.name}`}
                      className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/30" />
                    <div className="absolute top-4 left-4 font-display font-bold text-6xl text-gold leading-none">
                      {p.jersey}
                    </div>
                  </div>
                  <div className="col-span-3 p-6 flex flex-col">
                    <p className="font-display uppercase tracking-[0.2em] text-[0.65rem] text-gold">
                      {p.position}
                    </p>
                    <h3 className="mt-1 font-display font-bold uppercase text-2xl leading-tight">
                      {p.name}
                    </h3>

                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-gold" /> Age {p.age}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Ruler className="h-3.5 w-3.5 text-gold" /> {p.height}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="font-display uppercase tracking-wider text-[0.65rem] text-muted-foreground mb-2">
                        Strengths
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.strengths.map((s) => (
                          <span
                            key={s}
                            className="text-[0.65rem] px-2 py-1 bg-white/5 border border-white/10 text-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-muted-foreground leading-relaxed italic border-l-2 border-gold/40 pl-3">
                      "{p.notes}"
                    </p>
                  </div>
                </div>

                {/* Progress strip */}
                <div className="border-t border-white/5 bg-background/50 px-6 py-5">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-4 w-4 text-gold" />
                    <p className="font-display uppercase tracking-wider text-xs text-foreground">
                      Progress Highlights · Last 6 Months
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {p.progress.map((m) => (
                      <div key={m.label}>
                        <div className="font-display font-bold text-xl text-gold">{m.value}</div>
                        <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">120+ athletes are currently in our program.</p>
            <button
              type="button"
              className="inline-flex items-center gap-2 border border-gold text-gold px-7 py-4 font-display uppercase tracking-wider text-sm hover:bg-gold hover:text-gold-foreground transition-colors"
            >
              <Star className="h-4 w-4" />
              Request Full Roster Access
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
