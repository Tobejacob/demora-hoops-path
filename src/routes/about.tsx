import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import coaching from "@/assets/coaching.jpg";
import court from "@/assets/court.jpg";
import coachJoel from "@/assets/coach-joel.jpg";
import { CheckCircle2, Trophy, Users, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — D'Emora Basketball Academy" },
      {
        name: "description",
        content:
          "Mission, vision, philosophy and coaching structure of D'Emora Basketball Academy in Abuja, Nigeria.",
      },
      { property: "og:title", content: "About D'Emora Basketball Academy" },
      {
        property: "og:description",
        content:
          "A structured youth basketball institution built on discipline, growth, excellence and opportunity.",
      },
      { property: "og:image", content: coaching },
      { name: "twitter:image", content: coaching },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About D'Emora"
        title="A serious institution for serious young athletes."
        subtitle="We exist to develop disciplined basketball players, principled young people and credible pathways to professional opportunity."
        image={coaching}
      />

      {/* Mission & Vision */}
      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-2 gap-16">
          <div>
            <p className="heading-eyebrow">Our Mission</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl leading-tight text-balance">
              To develop <span className="text-gold">elite basketball talent</span> through
              structure, discipline and opportunity.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              D'Emora Basketball Academy operates as both a youth development program and a
              non-profit institution. We invest in young Nigerians who have the talent and the
              hunger to compete — and we equip them with the skills, structure and exposure to
              reach the highest levels of the game.
            </p>
          </div>
          <div>
            <p className="heading-eyebrow">Our Vision</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl leading-tight text-balance">
              To become Nigeria's most <span className="text-gold">trusted pipeline</span> for
              basketball excellence.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              By 2030, we aim to place D'Emora athletes in collegiate programs, professional
              leagues and national team rosters — while building one of Africa's most respected
              youth development institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-surface/40">
        <div className="container-page">
          <div className="max-w-3xl mb-16">
            <p className="heading-eyebrow">Development Philosophy</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              Process before <span className="text-gold">prestige.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              We believe great players are built — never assembled. Every athlete moves through a
              measurable, individualized pathway designed to maximize their ceiling.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Foundation",
                text: "Fundamentals, footwork, body control and basketball IQ built before anything else.",
              },
              {
                num: "02",
                title: "Specialization",
                text: "Position-specific development guided by coaches and measurable performance data.",
              },
              {
                num: "03",
                title: "Competition",
                text: "Structured exposure to local and regional tournaments with film review.",
              },
              {
                num: "04",
                title: "Pathway",
                text: "Connections to scouts, scholarships, leagues and professional opportunities.",
              },
            ].map((s) => (
              <div key={s.num} className="bg-background p-8 border border-white/5 hover:border-gold transition-colors">
                <div className="font-display text-5xl font-bold text-gold/30">{s.num}</div>
                <h3 className="mt-4 font-display uppercase text-xl tracking-wider">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Coach */}
      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-white/5">
              <img
                src={coachJoel}
                alt="Coach Joel Audu Arome, founder and head coach of D'Emora Basketball Academy"
                className="absolute inset-0 h-full w-full object-cover"
                width={1024}
                height={1280}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display uppercase text-xs tracking-[0.2em] text-gold">
                  Founder & Head Coach
                </p>
                <h3 className="mt-2 font-display font-bold uppercase text-3xl">
                  Joel Audu Arome
                </h3>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="heading-eyebrow">Meet The Coach</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl leading-tight text-balance">
              The vision behind <span className="text-gold">D'Emora.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Joel Audu Arome is the founder and head coach of D'Emora Basketball Academy. Driven
              by a conviction that Nigerian youth deserve a world-class basketball pathway, he
              built D'Emora into a structured institution where talent meets discipline, and where
              every athlete is developed as both a player and a person.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              His coaching philosophy blends NBA-level fundamentals with the values of
              accountability, character and long-term growth — equipping young athletes to compete
              at the highest levels while becoming role models off the court.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              <div className="border border-white/5 bg-surface/40 p-5">
                <Trophy className="h-6 w-6 text-gold" />
                <p className="mt-3 font-display uppercase tracking-wider text-sm">
                  Founder
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Architect of the D'Emora development system.
                </p>
              </div>
              <div className="border border-white/5 bg-surface/40 p-5">
                <Users className="h-6 w-6 text-gold" />
                <p className="mt-3 font-display uppercase tracking-wider text-sm">
                  Head Coach
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Leads on-court strategy and player development.
                </p>
              </div>
              <div className="border border-white/5 bg-surface/40 p-5">
                <Target className="h-6 w-6 text-gold" />
                <p className="mt-3 font-display uppercase tracking-wider text-sm">
                  Mentor
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Champions character, discipline and pathway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-surface/40">
        <div className="container-page grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={court} alt="Empty professional basketball court at night" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="heading-eyebrow">Core Values</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              The four standards every D'Emora athlete lives by.
            </h2>
            <div className="mt-10 space-y-6">
              {[
                ["Discipline", "Show up. Work hard. Hold yourself accountable. Every day."],
                ["Growth", "Get measurably better — week by week, month by month."],
                ["Excellence", "Compete to a standard, not to an opponent."],
                ["Opportunity", "Carry the responsibility of every door this game opens for you."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display uppercase tracking-wider text-xl">{t}</h3>
                    <p className="mt-1 text-muted-foreground">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coaching structure */}
      <section className="py-24 bg-surface/40">
        <div className="container-page">
          <div className="max-w-3xl mb-12">
            <p className="heading-eyebrow">Coaching Structure</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              A staff built like a <span className="text-gold">professional organization.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                role: "Director of Player Development",
                count: 1,
                desc: "Sets curriculum, oversees individual development plans and scouting evaluations.",
              },
              {
                role: "Head Coaches",
                count: 3,
                desc: "Lead position-group sessions, manage tier rosters and lead in-game strategy.",
              },
              {
                role: "Skills & Performance Coaches",
                count: 8,
                desc: "Specialists in shooting, ball handling, defense, strength and conditioning.",
              },
            ].map((s) => (
              <div key={s.role} className="bg-background border border-white/5 p-8">
                <div className="font-display font-bold text-6xl text-gold">{s.count}</div>
                <h3 className="mt-4 font-display uppercase tracking-wider text-lg">{s.role}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
