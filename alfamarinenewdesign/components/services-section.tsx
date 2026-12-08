import { Reveal } from '@/components/reveal'
import { services } from '@/lib/site-data'

export function ServicesSection() {
  return (
    <section
      id="xidmetler"
      aria-labelledby="xidmetler-title"
      className="scroll-mt-20 bg-secondary px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            id="xidmetler-title"
            className="max-w-3xl text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-6xl"
          >
            Satışdan sonra da <em className="text-accent">yanınızdayıq.</em>
          </h2>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Avadanlıq yalnız düzgün seçildikdə və vaxtında baxıldıqda etibarlıdır. Ona görə xidmətimiz
            mağazadan kənara çıxır.
          </p>
        </Reveal>

        <ol className="mt-16 border-t border-foreground/15">
          {services.map((service, index) => (
            <Reveal
              as="li"
              key={service.title}
              delay={index * 80}
              className="group grid gap-3 border-b border-foreground/15 py-8 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 lg:py-10"
            >
              <span className="font-serif text-sm tabular-nums text-accent sm:col-span-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-3xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:col-span-5 lg:text-4xl">
                {service.title}
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground sm:col-span-6 lg:col-span-5 lg:col-start-8">
                {service.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
