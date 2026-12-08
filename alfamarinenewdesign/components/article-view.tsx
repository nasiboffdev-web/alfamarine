import Image from 'next/image'
import { ArticleCard } from '@/components/article-card'
import { PageIntro } from '@/components/page-intro'
import { formatDate, type Article } from '@/lib/site-data'

export function ArticleView({
  article,
  related,
  basePath,
  sectionLabel,
}: {
  article: Article
  related: Article[]
  basePath: '/xeberler' | '/blog'
  sectionLabel: string
}) {
  return (
    <>
      <PageIntro title={article.title} crumbs={[{ href: basePath, label: sectionLabel }, { label: article.title }]} />

      <article className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground">
              {article.tag}
            </span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime} oxu</span>
          </p>
          <p className="mt-8 text-pretty font-serif text-2xl font-light leading-snug sm:text-3xl">{article.excerpt}</p>
        </div>

        <div className="relative mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl">
          <Image src={article.image} alt="" fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-6 text-pretty text-lg leading-relaxed text-foreground/85">
          {article.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-border px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-[1600px]">
            <h2 id="related-title" className="mb-10 font-serif text-3xl font-light tracking-tight">
              Digər yazılar
            </h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} basePath={basePath} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
