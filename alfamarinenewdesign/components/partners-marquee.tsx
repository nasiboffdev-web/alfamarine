import { partners } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function PartnersMarquee() {
  const loop = [...partners, ...partners]

  return (
    <section
      id="emekdaslar"
      aria-labelledby="emekdaslar-title"
      className="marquee scroll-mt-20 overflow-hidden border-y border-border py-16 lg:py-20"
    >
      <div className="mx-auto mb-10 flex max-w-[1600px] flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Əməkdaşlar
          </p>
          <h2 id="emekdaslar-title" className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
            Etibar etdiyimiz <em className="text-accent">brendlər</em>
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          Dünyanın aparıcı dəniz və sualtı avadanlıq istehsalçıları ilə birbaşa əməkdaşlıq edirik.
        </p>
      </div>

      <ul className="sr-only">
        {partners.map((partner) => (
          <li key={partner.name}>
            {partner.name} ({partner.origin})
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="animate-marquee flex w-max gap-3">
          {loop.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="group flex h-28 w-56 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl bg-secondary transition-colors duration-300 hover:bg-abyss hover:text-abyss-foreground sm:h-32 sm:w-64"
            >
              <span
                className={cn(
                  'text-2xl tracking-tight sm:text-3xl',
                  partner.style === 'serif' ? 'font-serif font-light italic' : 'font-sans font-semibold uppercase tracking-wider text-xl sm:text-2xl',
                )}
              >
                {partner.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-abyss-foreground/60">
                {partner.origin}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
