import type { Metadata } from 'next'
import { ArticleCard } from '@/components/article-card'
import { PageIntro } from '@/components/page-intro'
import { PartnersMarquee } from '@/components/partners-marquee'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { posts } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Dalğıc, nizə ovu və su texnikası üzrə bələdçilər və texniki məsləhətlər.',
}

export default function BlogPage() {
  const [lead, ...rest] = posts

  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro
          title="Sudan"
          accent="məsləhətlər"
          description="Avadanlıq seçimi, texniki baxım və təhlükəsiz dalış üzrə mütəxəssislərimizin yazıları."
          crumbs={[{ label: 'Blog' }]}
        />
        <section aria-label="Blog yazıları" className="px-4 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-[1600px] gap-x-6 gap-y-14 lg:grid-cols-4">
            <Reveal className="lg:col-span-2">
              <ArticleCard article={lead} basePath="/blog" featured />
            </Reveal>
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={(index + 1) * 80}>
                <ArticleCard article={post} basePath="/blog" />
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
