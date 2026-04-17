import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import court from "@/assets/court.jpg";
import grip from "@/assets/grip.jpg";
import { Heart, Users, Package, Check } from "lucide-react";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support D'Emora — Donate to Youth Basketball Development" },
      {
        name: "description",
        content:
          "Support a player, sponsor training programs or donate equipment. Every contribution funds youth empowerment through basketball.",
      },
      { property: "og:title", content: "Support D'Emora Basketball Academy" },
      {
        property: "og:description",
        content:
          "Sponsor a player or fund our development programs. Credible, transparent, impact-driven youth basketball investment.",
      },
      { property: "og:image", content: court },
      { name: "twitter:image", content: court },
    ],
  }),
  component: SupportPage,
});

const TIERS = [
  {
    icon: Heart,
    name: "Support a Player",
    amount: "₦25,000",
    period: "/month",
    pitch: "Cover one athlete's training fees, gear and competition entry.",
    perks: [
      "Quarterly impact updates",
      "Athlete profile assignment",
      "End-of-season report card",
      "Recognition on supporter wall",
    ],
    featured: false,
  },
  {
    icon: Users,
    name: "Sponsor a Program",
    amount: "₦250,000",
    period: "/quarter",
    pitch: "Fund a full position group's training block or skill camp.",
    perks: [
      "All Player tier benefits",
      "Group photo & video updates",
      "Logo placement on jerseys",
      "Invitation to showcase events",
      "Coach Q&A session",
    ],
    featured: true,
  },
  {
    icon: Package,
    name: "Equipment & Development",
    amount: "Custom",
    period: "",
    pitch: "Fund balls, gear, court time, transportation or capital projects.",
    perks: [
      "Detailed allocation report",
      "Naming opportunities available",
      "Annual sponsor appreciation",
      "Direct relationship with leadership",
    ],
    featured: false,
  },
];

const IMPACT = [
  { value: "₦12,500", label: "Provides one regulation basketball" },
  { value: "₦60,000", label: "Funds a full kit for one athlete" },
  { value: "₦300,000", label: "Covers tournament entry & travel for a team" },
  { value: "₦1,250,000", label: "Powers one full month of academy operations" },
];

function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support The Program"
        title="Invest in young athletes. Build a national pipeline."
        subtitle="D'Emora is structured, transparent and accountable. Every contribution is tracked, reported and put directly to work in the development of young Nigerian basketball talent."
        image={court}
      />

      {/* Tiers */}
      <section className="py-24 md:py-32">
        <div className="container-page">
          <div className="grid md:grid-cols-3 gap-6">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative p-8 md:p-10 flex flex-col border transition-all ${
                  t.featured
                    ? "border-gold bg-surface shadow-gold"
                    : "border-white/10 bg-surface/40 hover:border-white/20"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-8 bg-gold text-gold-foreground text-[0.65rem] font-display uppercase tracking-wider px-3 py-1">
                    Most Impact
                  </span>
                )}
                <t.icon className={`h-8 w-8 ${t.featured ? "text-gold" : "text-foreground"}`} />
                <h3 className="mt-5 font-display uppercase tracking-wider text-2xl">{t.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display font-bold text-5xl text-gold">{t.amount}</span>
                  <span className="text-muted-foreground">{t.period}</span>
                </div>
                <p className="mt-4 text-muted-foreground">{t.pitch}</p>

                <ul className="mt-8 space-y-3 flex-1">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm">
                      <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                      <span className="text-foreground">{p}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`mt-10 w-full py-4 font-display uppercase tracking-wider text-sm transition-colors ${
                    t.featured
                      ? "bg-gold text-gold-foreground hover:opacity-90"
                      : "border border-white/20 text-foreground hover:bg-white/5"
                  }`}
                >
                  Contribute
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact band */}
      <section className="py-24 bg-surface/40">
        <div className="container-page">
          <div className="max-w-3xl mb-12">
            <p className="heading-eyebrow">The Impact</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              Every contribution is <span className="text-gold">accounted for.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {IMPACT.map((i) => (
              <div key={i.value} className="border-l-2 border-gold pl-6 py-2">
                <div className="font-display font-bold text-4xl text-gold">{i.value}</div>
                <p className="mt-2 text-muted-foreground">{i.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="relative py-24 overflow-hidden">
        <img src={grip} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/85" />
        <div className="relative container-page max-w-3xl text-center mx-auto">
          <p className="heading-eyebrow">Built On Trust</p>
          <h2 className="mt-4 font-display font-bold uppercase text-3xl md:text-5xl text-balance leading-tight">
            Transparent finances. Measurable outcomes.
            <span className="block text-gold">Real young people.</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            We publish annual impact reports detailing every contribution, every program funded
            and every athlete supported. Sponsorship at D'Emora is a relationship, not a
            transaction.
          </p>
        </div>
      </section>
    </>
  );
}
