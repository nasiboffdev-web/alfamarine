import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleView } from '@/components/article-view'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getNews, news } from '@/lib/site-data'

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const item = getNews(slug)
  if (!item) return {}
  return { title: item.title, description: item.excerpt, openGraph: { images: [item.image] } }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = getNews(slug)
  if (!item) notFound()

  return (
    <>
      <SiteHeader />
      <main>
        <ArticleView
          article={item}
          related={news.filter((other) => other.slug !== slug)}
          basePath="/xeberler"
          sectionLabel="Xəbərlər"
        />
      </main>
      <SiteFooter />
    </>
  )
}
