import { BrandStory } from '@/components/brand-story'
import { CategoryGrid } from '@/components/category-grid'
import { ContactSection } from '@/components/contact-section'
import { HeroCarousel } from '@/components/hero-carousel'
import { NewsBlogSection } from '@/components/news-blog-section'
import { PartnersMarquee } from '@/components/partners-marquee'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <>
      <div className="flex h-svh min-h-[540px] flex-col">
        <SiteHeader />
        <main className="contents">
          <h1 className="sr-only">AlfaMarine — Beuchat dalğıc və dəniz avadanlığı, Bakı</h1>
          <div className="mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col gap-2 px-2 pb-2 sm:gap-3 sm:px-4 sm:pb-4">
            <HeroCarousel />
            <CategoryGrid
              className="shrink-0"
              tileClassName="h-[clamp(84px,15svh,190px)]"
            />
          </div>
        </main>
      </div>
      <BrandStory />
      <ServicesSection />
      <NewsBlogSection />
      <ContactSection />
      <PartnersMarquee />
      <SiteFooter />
    </>
  )
}
