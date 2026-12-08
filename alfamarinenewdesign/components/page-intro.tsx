import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function PageIntro({
  title,
  accent,
  description,
  crumbs,
}: {
  title: string
  accent?: string
  description?: string
  crumbs: { href?: string; label: string }[]
}) {
  return (
    <section className="px-2 sm:px-4">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 rounded-2xl bg-abyss p-6 text-abyss-foreground sm:p-10 lg:p-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-abyss-foreground/60">
            <li>
              <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-accent">
                <ArrowLeft className="size-3" aria-hidden="true" />
                Ana səhifə
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-accent">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="line-clamp-1 text-abyss-foreground">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="animate-rise text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-7xl lg:col-span-8">
            {title} {accent && <em className="text-accent">{accent}</em>}
          </h1>
          {description && (
            <p
              className="animate-rise max-w-md text-pretty leading-relaxed text-abyss-foreground/75 lg:col-span-4"
              style={{ animationDelay: '150ms' }}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
