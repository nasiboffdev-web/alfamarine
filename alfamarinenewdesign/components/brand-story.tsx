import Image from 'next/image'
import { CountUp } from '@/components/count-up'
import { Reveal } from '@/components/reveal'

const milestones = [
  { year: 1934, text: 'Georges Beuchat Marseldə şirkətini qurur.' },
  { year: 1947, text: 'Dünyada ilk nizə tüfənglərindən biri ixtira edilir.' },
  { year: 1953, text: 'İzolyasiyalı su paltarı — termal qorumada inqilab.' },
]

export function BrandStory() {
  return (
    <section id="beuchat" aria-labelledby="beuchat-title" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Brendin hekayəsi
          </p>
          <h2
            id="beuchat-title"
            className="text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Sualtı dünyanın <em className="text-accent">pioneri</em> ilə birlikdə.
          </h2>
        </Reveal>

        <Reveal className="flex flex-col justify-end gap-6 lg:col-span-5 lg:col-start-8" delay={150}>
          <p className="text-pretty text-lg leading-relaxed text-foreground/80">
            Georges Beuchat iki böyük ixtirası sayəsində öz adını daşıyan şirkəti sualtı idman növlərinin
            pioneri etdi. İzolyasiyalı su paltarı bütün sualtı fəaliyyətlərdə böyük sıçrayışa səbəb oldu və
            Beuchat-ı termal qoruma sahəsində istinad brendinə çevirdi.
          </p>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            AlfaMarine bu mirası Azərbaycana gətirir: orijinal məhsullar, rəsmi zəmanət və suyu tanıyan
            komandanın peşəkar məsləhəti.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1600px] gap-3 lg:mt-24 lg:grid-cols-12">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5 lg:aspect-auto">
          <Image
            src="/images/cat-spearfishing.png"
            alt="Beuchat nizə ovu tüfəngi"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <div className="flex flex-col gap-3 lg:col-span-7">
          <Reveal className="grid grid-cols-3 gap-3" delay={100}>
            {[
              { value: 90, suffix: '+', label: 'il təcrübə' },
              { value: 8, suffix: '', label: 'məhsul kateqoriyası' },
              { value: 100, suffix: '%', label: 'orijinal məhsul' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-secondary p-5 sm:p-8">
                <p className="font-serif text-4xl font-light tracking-tight sm:text-6xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="flex-1 rounded-2xl bg-abyss p-6 text-abyss-foreground sm:p-10" delay={200}>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-abyss-foreground/60">
              Zaman xətti
            </h3>
            <ol className="mt-6">
              {milestones.map((item) => (
                <li
                  key={item.year}
                  className="group grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-abyss-foreground/10 py-5 first:border-t-0 sm:gap-10"
                >
                  <span className="font-serif text-3xl font-light tabular-nums text-accent transition-transform duration-300 group-hover:translate-x-1 sm:text-5xl">
                    {item.year}
                  </span>
                  <span className="text-pretty text-abyss-foreground/85 sm:text-lg">{item.text}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
