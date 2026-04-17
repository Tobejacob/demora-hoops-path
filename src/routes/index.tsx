import { createFileRoute, Link } from "@tanstack/react-router";
import heroDunk from "@/assets/hero-dunk.jpg";
import trainingDrill from "@/assets/training-drill.jpg";
import teamHuddle from "@/assets/team-huddle.jpg";
import grip from "@/assets/grip.jpg";
import { ArrowRight, Target, Users, Trophy, Heart } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D'Emora Basketball Academy — Developing Excellence in Nigeria" },
      {
        name: "description",
        content:
          "Structured youth basketball development in Abuja, Nigeria. Shaping discipline, talent and opportunity through elite training.",
      },
      { property: "og:title", content: "D'Emora Basketball Academy" },
      {
        property: "og:description",
        content:
          "Developing the next generation of basketball excellence in Nigeria through discipline, structure and opportunity.",
      },
    ],
  }),
  component: HomePage,
});

const PILLARS = [
  {
    icon: Target,
    title: "Discipline",
    text: "Structured training built on accountability, focus and the habits of professional athletes.",
  },
  {
    icon: Trophy,
    title: "Excellence",
    text: "Elite coaching standards designed to produce players who can compete at the highest levels.",
  },
  {
    icon: Users,
    title: "Growth",
    text: "Holistic development — physical, technical, tactical and mental — tracked month over month.",
  },
  {
    icon: Heart,
    title: "Opportunity",
    text: "A pathway to scholarships, professional contracts and a life shaped by the game.",
  },
];

const STATS = [
  { value: "120+", label: "Athletes in Program" },
  { value: "12", label: "Coaching Staff" },
  { value: "8", label: "Years Developing Talent" },
  { value: "35+", label: "Players Placed" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <img
          src={heroDunk}
          alt="Young Nigerian basketball player executing a powerful dunk"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 gradient-hero-overlay" />
        <div className="absolute inset-0 gradient-spotlight" />

        <div className="relative container-page pb-20 md:pb-32 pt-32 w-full">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="h-px w-12 bg-gold" />
              <span className="heading-eyebrow">D'Emora · Abuja, Nigeria</span>
            </div>
            <h1 className="font-display font-bold uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] text-balance text-foreground animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Developing the
              <br />
              <span className="text-gold">Next Generation</span>
              <br />
              of Basketball Excellence
            </h1>
            <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed animate-in fade-in duration-1000 delay-200">
              D'Emora Basketball Academy is a structured youth development program shaping
              discipline, talent and opportunity through basketball.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 animate-in fade-in duration-1000 delay-300">
              <Link
                to="/players"
                className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-all hover:gap-3"
              >
                View Players <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/program"
                className="inline-flex items-center gap-2 bg-white/5 backdrop-blur border border-white/15 text-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
              >
                Join Academy
              </Link>
              <Link
                to="/support"
                className="inline-flex items-center gap-2 text-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:text-gold transition-colors"
              >
                Support Program
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-background/70 backdrop-blur-md hidden md:block">
          <div className="container-page grid grid-cols-4 divide-x divide-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="py-6 px-4 text-center">
                <div className="font-display font-bold text-3xl text-gold">{s.value}</div>
                <div className="mt-1 text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={trainingDrill}
                alt="Coach instructing young basketball academy team"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                width={1600}
                height={1024}
              />
              <div className="absolute -bottom-px left-0 right-0 h-1/4 bg-gradient-to-t from-background to-transparent" />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="heading-eyebrow">The Mission</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl leading-[1.05] text-balance">
              We don't just train players.
              <span className="block text-gold">We build futures.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Modeled after the world's leading youth academies, D'Emora delivers a structured
              pathway from raw talent to professional opportunity. Every athlete in our program
              receives elite coaching, measurable progress tracking and a values framework that
              prepares them for life beyond the game.
            </p>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {PILLARS.map((p) => (
                <div key={p.title} className="border-l-2 border-gold pl-5">
                  <p.icon className="h-5 w-5 text-gold mb-3" />
                  <h3 className="font-display uppercase tracking-wider text-base text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-32 overflow-hidden">
        <img
          src={teamHuddle}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/75" />
        <div className="relative container-page text-center max-w-3xl mx-auto">
          <p className="heading-eyebrow">For Parents · For Sponsors · For Players</p>
          <h2 className="mt-5 font-display font-bold uppercase text-4xl md:text-6xl leading-[1.05] text-balance">
            Be part of something
            <br />
            <span className="text-gold">structured, serious & lasting.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Whether you're enrolling your child, scouting talent, or supporting youth empowerment
            — there is a place for you in the D'Emora movement.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Link
              to="/parents"
              className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-all"
            >
              Enroll Your Child <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/support"
              className="inline-flex items-center gap-2 border border-white/20 text-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:bg-white/5 transition-colors"
            >
              Sponsor a Player
            </Link>
          </div>
        </div>
      </section>

      {/* Three column highlight */}
      <section className="py-24 md:py-32">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="heading-eyebrow">Inside The Academy</p>
              <h2 className="mt-3 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
                Built like a <span className="text-gold">professional</span> organization.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-foreground font-display uppercase tracking-wider text-sm hover:text-gold transition-colors"
            >
              Learn the Philosophy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-1 bg-white/5">
            {[
              {
                tag: "01 / Development",
                title: "Player Pathway",
                text: "A multi-tier system that takes athletes from foundation through elite competition.",
                img: grip,
                to: "/program" as const,
              },
              {
                tag: "02 / Roster",
                title: "Scouting Database",
                text: "Every player profiled with measurable progress — strengths, growth notes, milestones.",
                img: trainingDrill,
                to: "/players" as const,
              },
              {
                tag: "03 / Community",
                title: "Parent Partnership",
                text: "Monthly progress reports and direct communication with our coaching staff.",
                img: teamHuddle,
                to: "/parents" as const,
              },
            ].map((c) => (
              <Link
                key={c.title}
                to={c.to}
                className="group relative bg-surface overflow-hidden aspect-[4/5] block"
              >
                <img
                  src={c.img}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-8">
                  <p className="font-display uppercase tracking-[0.2em] text-[0.7rem] text-gold">
                    {c.tag}
                  </p>
                  <h3 className="mt-3 font-display font-bold uppercase text-2xl md:text-3xl">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">{c.text}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-foreground text-sm font-display uppercase tracking-wider group-hover:text-gold transition-colors">
                    Explore <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
