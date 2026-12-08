import type { Metadata } from 'next'
import { ArticleCard } from '@/components/article-card'
import { PageIntro } from '@/components/page-intro'
import { PartnersMarquee } from '@/components/partners-marquee'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { news } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Xəbərlər',
  description: 'AlfaMarine-dən yeni məhsullar, kampaniyalar və tədbirlər haqqında son xəbərlər.',
}

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro
          title="Xəbərlər və"
          accent="elanlar"
          description="Yeni məhsullar, mövsümlük kampaniyalar və AlfaMarine-dəki tədbirlər haqqında ilk siz xəbər tutun."
          crumbs={[{ label: 'Xəbərlər' }]}
        />
        <section aria-label="Xəbər siyahısı" className="px-4 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-[1600px] gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ArticleCard article={item} basePath="/xeberler" />
              </Reveal>
            ))}
          </div>
        </section>
        <PartnersMarquee />
      </main>
      <SiteFooter />
    </>
  )
}
