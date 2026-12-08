import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Reveal } from '@/components/reveal'
import { news, posts } from '@/lib/site-data'

function SectionHead({ id, eyebrow, title, href, linkLabel }: { id: string; eyebrow: string; title: React.ReactNode; href: string; linkLabel: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h2 id={id} className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="group inline-flex items-center gap-2 self-start rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background sm:self-auto"
      >
        {linkLabel}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </div>
  )
}

export function NewsBlogSection() {
  const [lead, ...rest] = news

  return (
    <>
      <section id="xeberler" aria-labelledby="xeberler-title" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <SectionHead
            id="xeberler-title"
            eyebrow="Xəbərlər"
            title={
              <>
                Son <em className="text-accent">yeniliklər</em>
              </>
            }
            href="/xeberler"
            linkLabel="Bütün xəbərlər"
          />
          <div className="grid gap-x-6 gap-y-12 lg:grid-cols-4">
            <Reveal className="lg:col-span-2">
              <ArticleCard article={lead} basePath="/xeberler" featured />
            </Reveal>
            {rest.map((item, index) => (
              <Reveal key={item.slug} delay={(index + 1) * 100}>
                <ArticleCard article={item} basePath="/xeberler" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" aria-labelledby="blog-title" className="scroll-mt-20 bg-secondary/60 px-4 py-24 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <SectionHead
            id="blog-title"
            eyebrow="Blog"
            title={
              <>
                Sudan <em className="text-accent">məsləhətlər</em>
              </>
            }
            href="/blog"
            linkLabel="Bloga keç"
          />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 100}>
                <ArticleCard article={post} basePath="/blog" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
