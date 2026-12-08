import Image from 'next/image'
import type { Metadata } from 'next'
import { BrandStory } from '@/components/brand-story'
import { ContactSection } from '@/components/contact-section'
import { PageIntro } from '@/components/page-intro'
import { PartnersMarquee } from '@/components/partners-marquee'
import { Reveal } from '@/components/reveal'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Haqqımızda',
  description:
    'AlfaMarine — Bakıda dalğıc, nizə ovu, su texnikası və dəniz avadanlığı üzrə ixtisaslaşmış şirkət, Beuchat-ın rəsmi distributoru.',
}

const values = [
  { title: 'Orijinallıq', text: 'Yalnız rəsmi kanallardan gələn, zəmanətli məhsullar satırıq.' },
  { title: 'Təcrübə', text: 'Komandamız dalğıc, ovçu və kapitanlardan ibarətdir — suyu özümüz tanıyırıq.' },
  { title: 'Servis', text: 'Satışdan sonra da yanınızdayıq: baxım, təmir və ehtiyat hissələri.' },
  { title: 'Təhlükəsizlik', text: 'Hər tövsiyəmiz beynəlxalq təhlükəsizlik standartlarına əsaslanır.' },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro
          title="Suyu tanıyan"
          accent="komanda."
          description="AlfaMarine Bakıda sualtı idman və dəniz texnikası üçün etibarlı ünvandır: avadanlıq, servis və peşəkar məsləhət bir yerdə."
          crumbs={[{ label: 'Haqqımızda' }]}
        />

        <section aria-labelledby="deyerler-title" className="px-4 py-20 sm:px-6 lg:py-28">
          <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-12">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-6 lg:aspect-auto">
              <Image
                src="/images/hero-2.jpg"
                alt="Sahil yaxınlığında su motosikleti sürən gənc qadın"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal>
                <h2 id="deyerler-title" className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
                  Dəyərlərimiz
                </h2>
                <p className="mt-4 text-pretty text-muted-foreground">
                  İllərdir Xəzər sahillərində həvəskar və peşəkarlara xidmət edirik. Məqsədimiz hər müştərinin suya
                  daha təhlükəsiz və daha həzzli çıxmasıdır.
                </p>
              </Reveal>
              <dl className="mt-10 border-t border-foreground/15">
                {values.map((value, index) => (
                  <Reveal key={value.title} delay={index * 80} className="grid gap-2 border-b border-foreground/15 py-6 sm:grid-cols-[10rem_1fr]">
                    <dt className="font-serif text-2xl font-light">{value.title}</dt>
                    <dd className="text-pretty text-muted-foreground">{value.text}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <BrandStory />
        <ServicesSection />
        <PartnersMarquee />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
