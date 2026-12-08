import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { formatDate, type Article } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function ArticleCard({
  article,
  basePath,
  featured = false,
}: {
  article: Article
  basePath: '/xeberler' | '/blog'
  featured?: boolean
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl bg-secondary',
          featured ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[4/3]',
        )}
      >
        <Image
          src={article.image}
          alt=""
          fill
          sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider backdrop-blur">
          {article.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </p>
        <h3
          className={cn(
            'mt-2 text-balance font-serif font-light leading-tight tracking-tight transition-colors group-hover:text-accent',
            featured ? 'text-3xl sm:text-4xl' : 'text-2xl',
          )}
        >
          <Link href={`${basePath}/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-pretty text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium">
          Ətraflı oxu
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  )
}
