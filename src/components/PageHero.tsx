interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}

export function PageHero({ eyebrow, title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative pt-20 md:pt-24">
      <div className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 gradient-hero-overlay" />
        <div className="absolute inset-0 gradient-spotlight" />
        <div className="relative h-full container-page flex flex-col justify-end pb-12 md:pb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-gold" />
            <span className="heading-eyebrow">{eyebrow}</span>
          </div>
          <h1 className="font-display uppercase font-bold text-4xl md:text-6xl lg:text-7xl text-foreground text-balance max-w-4xl leading-[0.95]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
