import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import shooting from "@/assets/shooting.jpg";
import dribbling from "@/assets/dribbling.jpg";
import defense from "@/assets/defense.jpg";
import fitness from "@/assets/fitness.jpg";
import trainingDrill from "@/assets/training-drill.jpg";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Program & Training — D'Emora Basketball Academy" },
      {
        name: "description",
        content:
          "Weekly training schedule, skill development pillars and competition pathway at D'Emora Basketball Academy.",
      },
      { property: "og:title", content: "D'Emora Training Program" },
      {
        property: "og:description",
        content:
          "A structured weekly training system covering shooting, ball handling, defense and fitness.",
      },
      { property: "og:image", content: trainingDrill },
      { name: "twitter:image", content: trainingDrill },
    ],
  }),
  component: ProgramPage,
});

const PILLARS = [
  {
    title: "Shooting",
    img: shooting,
    text: "Form correction, range development, off-the-dribble shooting and game-pace shot selection.",
    items: ["Form & Mechanics", "Catch-and-Shoot", "Pull-up Series", "Free Throw Routine"],
  },
  {
    title: "Ball Handling",
    img: dribbling,
    text: "Two-ball drills, change-of-direction work, finishing packages and pick-and-roll reads.",
    items: ["Stationary Series", "Cone Patterns", "Live Defense Reads", "Finishing Package"],
  },
  {
    title: "Defense",
    img: defense,
    text: "Stance, slides, closeouts, help-rotation principles and team defensive concepts.",
    items: ["1-on-1 Containment", "Closeout Discipline", "Help & Recover", "Pick-and-Roll Defense"],
  },
  {
    title: "Fitness & Strength",
    img: fitness,
    text: "Age-appropriate strength training, conditioning, mobility and injury prevention.",
    items: ["Strength Block", "Conditioning", "Mobility", "Recovery Protocols"],
  },
];

const SCHEDULE = [
  { day: "Monday", focus: "Skill Foundations", time: "4:00 – 6:30 PM" },
  { day: "Tuesday", focus: "Strength & Conditioning", time: "4:00 – 5:30 PM" },
  { day: "Wednesday", focus: "Position Group Training", time: "4:00 – 6:30 PM" },
  { day: "Thursday", focus: "Team Concepts & Film", time: "4:00 – 6:30 PM" },
  { day: "Friday", focus: "Live Scrimmage", time: "4:00 – 7:00 PM" },
  { day: "Saturday", focus: "Competition / Tournaments", time: "All Day" },
  { day: "Sunday", focus: "Recovery & Optional Skills", time: "Optional" },
];

function ProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="Program & Training"
        title="A weekly system designed to build complete players."
        subtitle="Structure breeds consistency. Consistency breeds excellence. Here is what a week inside the academy looks like."
        image={trainingDrill}
      />

      {/* Pillars */}
      <section className="py-24 md:py-32">
        <div className="container-page">
          <div className="max-w-3xl mb-16">
            <p className="heading-eyebrow">Skill Development</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              Four pillars. <span className="text-gold">Zero shortcuts.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-1 bg-white/5">
            {PILLARS.map((p, i) => (
              <article
                key={p.title}
                className="group relative bg-surface aspect-[4/3] md:aspect-[5/4] overflow-hidden"
              >
                <img
                  src={p.img}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-8">
                  <p className="font-display uppercase tracking-[0.2em] text-[0.65rem] text-gold">
                    Pillar 0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display font-bold uppercase text-3xl md:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground max-w-md">{p.text}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.items.map((it) => (
                      <span
                        key={it}
                        className="text-[0.65rem] px-2 py-1 bg-background/60 border border-white/10 backdrop-blur"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly schedule */}
      <section className="py-24 bg-surface/40">
        <div className="container-page">
          <div className="max-w-3xl mb-12">
            <p className="heading-eyebrow">Weekly Schedule</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              Six days of work. <span className="text-gold">One day of recovery.</span>
            </h2>
          </div>

          <div className="border border-white/10">
            {SCHEDULE.map((s, i) => (
              <div
                key={s.day}
                className={`grid grid-cols-12 gap-4 px-6 py-6 items-center ${
                  i !== SCHEDULE.length - 1 ? "border-b border-white/5" : ""
                } hover:bg-white/[0.02] transition-colors`}
              >
                <div className="col-span-3 md:col-span-2">
                  <p className="font-display uppercase tracking-wider text-base md:text-lg text-foreground">
                    {s.day}
                  </p>
                </div>
                <div className="col-span-9 md:col-span-7">
                  <p className="text-foreground">{s.focus}</p>
                </div>
                <div className="hidden md:block md:col-span-3 text-right">
                  <p className="font-display text-sm text-gold">{s.time}</p>
                </div>
                <div className="md:hidden col-span-12">
                  <p className="font-display text-xs text-gold">{s.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition */}
      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="heading-eyebrow">Competition Pathway</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              We don't train to <span className="text-gold">scrimmage.</span> We train to{" "}
              <span className="text-gold">compete.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              D'Emora athletes participate in regional youth tournaments, invitational showcases
              and national federation events. Every game is filmed, reviewed and used as a
              development tool.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Monthly inter-academy scrimmages",
                "Quarterly regional tournaments",
                "Annual national showcase",
                "Scout-attended exposure events",
              ].map((c) => (
                <li key={c} className="flex items-center gap-3 text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/parents"
              className="mt-10 inline-flex items-center gap-2 bg-gold text-gold-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Enroll Your Athlete <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={defense} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
