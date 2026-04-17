import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import coaching from "@/assets/coaching.jpg";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — D'Emora Basketball Academy" },
      {
        name: "description",
        content:
          "Reach D'Emora Basketball Academy in Abuja, Nigeria. Enrollment, partnerships, sponsorships and general enquiries.",
      },
      { property: "og:title", content: "Contact D'Emora Basketball Academy" },
      {
        property: "og:description",
        content: "Get in touch — enrollment, partnerships, sponsorship and media enquiries.",
      },
      { property: "og:image", content: coaching },
      { name: "twitter:image", content: coaching },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's start the conversation."
        subtitle="Whether you're a parent considering enrollment, a sponsor exploring partnership, or media — we'll respond within two business days."
        image={coaching}
      />

      <section className="py-24 md:py-32">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <p className="heading-eyebrow">Send A Message</p>
            <h2 className="mt-4 font-display font-bold uppercase text-3xl md:text-4xl">
              Tell us how we can help.
            </h2>

            {sent ? (
              <div className="mt-10 border border-gold bg-gold/10 p-8">
                <h3 className="font-display uppercase tracking-wider text-xl text-gold">
                  Message received
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Thank you. A member of our team will be in touch within two business days.
                </p>
              </div>
            ) : (
              <form
                className="mt-10 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Full Name" name="name" required />
                  <Field label="Email Address" name="email" type="email" required />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Phone" name="phone" type="tel" />
                  <Select
                    label="I am a..."
                    name="role"
                    options={["Parent", "Sponsor / Partner", "Player", "Media", "Other"]}
                  />
                </div>
                <Field label="Subject" name="subject" required />
                <div>
                  <label className="font-display uppercase tracking-wider text-xs text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    required
                    className="w-full bg-surface border border-white/10 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-gold text-gold-foreground px-7 py-4 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-surface border border-white/10 p-8">
              <p className="heading-eyebrow">Headquarters</p>
              <ul className="mt-6 space-y-5">
                <Info icon={MapPin} title="Location">
                  D'Emora Basketball Academy
                  <br />
                  Abuja, FCT, Nigeria
                </Info>
                <Info icon={Mail} title="Email">
                  info@demoraacademy.ng
                  <br />
                  enrollment@demoraacademy.ng
                </Info>
                <Info icon={Phone} title="Phone">
                  +234 800 000 0000
                  <br />
                  Mon–Sat · 9:00 AM – 6:00 PM
                </Info>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-gold/15 to-transparent border border-gold/30 p-8">
              <h3 className="font-display uppercase tracking-wider text-lg text-gold">
                Schedule a Visit
              </h3>
              <p className="mt-3 text-muted-foreground">
                Parents are welcome to tour our facilities and observe a training session by
                appointment. Email enrollment@demoraacademy.ng to book.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-display uppercase tracking-wider text-xs text-muted-foreground mb-2 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-surface border border-white/10 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
      />
    </div>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="font-display uppercase tracking-wider text-xs text-muted-foreground mb-2 block">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="w-full bg-surface border border-white/10 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function Info({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <div className="h-10 w-10 shrink-0 inline-flex items-center justify-center bg-gold/10 border border-gold/30">
        <Icon className="h-4 w-4 text-gold" />
      </div>
      <div>
        <p className="font-display uppercase tracking-wider text-xs text-muted-foreground">
          {title}
        </p>
        <p className="mt-1 text-foreground leading-relaxed">{children}</p>
      </div>
    </li>
  );
}
