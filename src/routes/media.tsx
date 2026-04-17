import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import grip from "@/assets/grip.jpg";
import shooting from "@/assets/shooting.jpg";
import defense from "@/assets/defense.jpg";
import dribbling from "@/assets/dribbling.jpg";
import fitness from "@/assets/fitness.jpg";
import teamHuddle from "@/assets/team-huddle.jpg";
import trainingDrill from "@/assets/training-drill.jpg";
import coaching from "@/assets/coaching.jpg";
import court from "@/assets/court.jpg";
import heroDunk from "@/assets/hero-dunk.jpg";
import { Play } from "lucide-react";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media & Highlights — D'Emora Basketball Academy" },
      {
        name: "description",
        content:
          "Training sessions, matches, team events and player highlights from D'Emora Basketball Academy.",
      },
      { property: "og:title", content: "D'Emora Media Center" },
      {
        property: "og:description",
        content: "Action photography, training footage and player highlights.",
      },
      { property: "og:image", content: heroDunk },
      { name: "twitter:image", content: heroDunk },
    ],
  }),
  component: MediaPage,
});

const GALLERY: { img: string; tag: string; title: string; span?: string }[] = [
  { img: heroDunk, tag: "Highlight", title: "Sunset court session", span: "md:col-span-2 md:row-span-2" },
  { img: trainingDrill, tag: "Training", title: "Daily lineup drill" },
  { img: shooting, tag: "Skills", title: "Shooting block" },
  { img: defense, tag: "Match", title: "Defensive set" },
  { img: dribbling, tag: "Drill", title: "Cone pattern work" },
  { img: teamHuddle, tag: "Team", title: "Pre-match huddle", span: "md:col-span-2" },
  { img: fitness, tag: "Conditioning", title: "Sprint sequence" },
  { img: coaching, tag: "Mentorship", title: "Strategy session" },
  { img: court, tag: "Venue", title: "Home court", span: "md:col-span-2" },
  { img: grip, tag: "Detail", title: "Player focus" },
];

function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media Center"
        title="The work, captured."
        subtitle="Inside training sessions, match days, team events and player highlights from across the academy."
        image={heroDunk}
      />

      {/* Featured video */}
      <section className="py-16">
        <div className="container-page">
          <div className="relative aspect-video overflow-hidden bg-surface group cursor-pointer">
            <img src={teamHuddle} alt="Team huddle at sunset" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" loading="lazy" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-20 w-20 md:h-24 md:w-24 rounded-full bg-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform">
                <Play className="h-8 w-8 md:h-10 md:w-10 text-gold-foreground fill-current ml-1" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-background to-transparent">
              <p className="heading-eyebrow">Featured Film</p>
              <h2 className="mt-2 font-display font-bold uppercase text-2xl md:text-4xl">
                Inside The Academy · Spring Showcase 2025
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="py-6 border-y border-white/5">
        <div className="container-page flex flex-wrap items-center gap-3">
          <span className="font-display uppercase tracking-wider text-xs text-muted-foreground mr-2">
            Category:
          </span>
          {["All", "Training", "Matches", "Team Events", "Highlights"].map((f, i) => (
            <button
              key={f}
              type="button"
              className={`px-4 py-2 text-xs font-display uppercase tracking-wider border transition-colors ${
                i === 0
                  ? "border-gold bg-gold text-gold-foreground"
                  : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[220px] gap-3">
            {GALLERY.map((g, i) => (
              <figure
                key={i}
                className={`group relative overflow-hidden bg-surface ${g.span ?? ""}`}
              >
                <img
                  src={g.img}
                  alt={g.title}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display uppercase tracking-[0.2em] text-[0.6rem] text-gold">
                    {g.tag}
                  </p>
                  <p className="mt-1 font-display uppercase text-sm text-foreground">{g.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
