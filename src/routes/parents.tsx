import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import coaching from "@/assets/coaching.jpg";
import teamHuddle from "@/assets/team-huddle.jpg";
import { MessageSquare, FileText, Calendar, Eye, ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "Parents & Community — D'Emora Basketball Academy" },
      {
        name: "description",
        content:
          "How D'Emora partners with parents through transparent communication, monthly progress reports and structured engagement.",
      },
      { property: "og:title", content: "Parents & Community at D'Emora" },
      {
        property: "og:description",
        content:
          "A structured parent partnership program built on transparency, progress reporting and engagement.",
      },
      { property: "og:image", content: teamHuddle },
      { name: "twitter:image", content: teamHuddle },
    ],
  }),
  component: ParentsPage,
});

function ParentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Parents & Community"
        title="Parents are partners. Not spectators."
        subtitle="Your child's development is a shared project. We treat parents as stakeholders — with transparency, structure and respect."
        image={teamHuddle}
      />

      {/* Philosophy */}
      <section className="py-24 md:py-32">
        <div className="container-page max-w-4xl">
          <p className="heading-eyebrow">Engagement Philosophy</p>
          <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance leading-tight">
            We will tell you the <span className="text-gold">truth</span> about your child's
            game — and we will do it on a <span className="text-gold">schedule.</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            Too many programs leave parents in the dark. We believe the opposite. Every D'Emora
            family receives structured, professional communication on their child's development —
            so you always know how they're progressing, what they're working on, and where they're
            headed.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-surface/40">
        <div className="container-page">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1 bg-white/5">
            {[
              {
                icon: FileText,
                title: "Monthly Progress Reports",
                text: "Each athlete receives a written development report — strengths, areas of focus, attendance and measurable benchmarks.",
              },
              {
                icon: MessageSquare,
                title: "Direct Communication",
                text: "Coaches are reachable. Every parent has a contact channel and a quarterly 1-on-1 review with the head coach.",
              },
              {
                icon: Calendar,
                title: "Parent Meetings & Events",
                text: "Quarterly parent gatherings, open training days and showcase invitations keep families inside the program.",
              },
              {
                icon: Eye,
                title: "Transparency by Default",
                text: "We share the curriculum, the standards and the data. No hidden expectations, no vague feedback.",
              },
              {
                icon: ShieldCheck,
                title: "Safeguarding & Wellbeing",
                text: "Trained staff, clear codes of conduct and a child-first environment your family can trust.",
              },
              {
                icon: FileText,
                title: "Academic Accountability",
                text: "School performance is monitored. We support — and require — academic discipline alongside athletic growth.",
              },
            ].map((p) => (
              <div key={p.title} className="bg-background p-8">
                <p.icon className="h-7 w-7 text-gold" />
                <h3 className="mt-5 font-display uppercase tracking-wider text-xl">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample report */}
      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="heading-eyebrow">Inside a Progress Report</p>
            <h2 className="mt-4 font-display font-bold uppercase text-4xl md:text-5xl text-balance">
              You'll always know <span className="text-gold">where your child stands.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Every month, families receive a structured report covering technical progress,
              physical development, attendance, attitude, academic check-in and next-month focus.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 bg-gold text-gold-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Schedule a Parent Tour <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="bg-surface border border-white/10 p-6 md:p-8 shadow-elevated">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <p className="font-display uppercase tracking-wider text-xs text-gold">
                  Monthly Report · Sample
                </p>
                <p className="mt-1 font-display font-bold text-xl">D. Okonkwo · #07 · PG</p>
              </div>
              <div className="font-display text-sm text-muted-foreground">March 2025</div>
            </div>

            <dl className="space-y-4 text-sm">
              {[
                ["Attendance", "23 / 24 sessions"],
                ["Technical Focus", "Pull-up shooting · Pick-and-roll reads"],
                ["Measurable Growth", "+12% catch-and-shoot accuracy"],
                ["Conditioning", "Sprint times improved 0.3s"],
                ["Attitude & Leadership", "Excellent — voted weekly captain x2"],
                ["Academic Check-in", "On track — verified with parent"],
                ["April Focus", "Off-hand finishing · Defensive closeouts"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-2 border-b border-white/5 last:border-0">
                  <dt className="font-display uppercase tracking-wider text-[0.65rem] text-muted-foreground col-span-1">
                    {k}
                  </dt>
                  <dd className="text-foreground col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Reassurance band */}
      <section className="relative py-24 overflow-hidden">
        <img src={coaching} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative container-page text-center max-w-3xl mx-auto">
          <h2 className="font-display font-bold uppercase text-3xl md:text-5xl text-balance leading-tight">
            "When my son joined D'Emora, I knew within a month
            <span className="block text-gold mt-2">he was in the right place."</span>
          </h2>
          <p className="mt-6 text-muted-foreground">— Parent of an academy athlete, Abuja</p>
        </div>
      </section>
    </>
  );
}
