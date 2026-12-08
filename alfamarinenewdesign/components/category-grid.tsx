import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories, type Category } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function CategoryGrid({
  items = categories,
  className,
  tileClassName,
  headingId = 'kateqoriyalar-title',
}: {
  items?: Category[]
  className?: string
  tileClassName?: string
  headingId?: string
}) {
  return (
    <section id="kateqoriyalar" aria-labelledby={headingId} className={cn('scroll-mt-20', className)}>
      <h2 id={headingId} className="sr-only">
        Kateqoriyalar
      </h2>
      <ul className="grid grid-cols-4 gap-2 sm:gap-3">
        {items.map((category, index) => (
          <li key={category.slug}>
            <Link
              href={`/kateqoriya/${category.slug}`}
              className={cn(
                'group relative flex h-full overflow-hidden rounded-xl bg-abyss text-abyss-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent',
                tileClassName,
              )}
            >
              <Image
                src={category.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent transition-opacity duration-500 group-hover:opacity-80"
              />
              <span
                aria-hidden="true"
                className="absolute left-2 top-2 font-serif text-[10px] tabular-nums text-abyss-foreground/70 sm:left-3 sm:top-3 sm:text-xs"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 hidden size-8 items-center justify-center rounded-full bg-abyss-foreground text-abyss opacity-0 transition-all duration-300 group-hover:rotate-0 group-hover:opacity-100 sm:right-3 sm:top-3 sm:flex sm:-rotate-45"
              >
                <ArrowUpRight className="size-4" />
              </span>
              <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-2 sm:p-3 lg:p-4">
                <span className="text-pretty text-[11px] font-medium leading-tight sm:text-sm lg:text-base">
                  <span className="sm:hidden">{category.short}</span>
                  <span className="hidden sm:inline">{category.name}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 lg:block"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
