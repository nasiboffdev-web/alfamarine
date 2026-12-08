import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CategoryGrid } from '@/components/category-grid'
import { ContactSection } from '@/components/contact-section'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { categories, getCategory } from '@/lib/site-data'

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return {}
  return {
    title: category.name,
    description: category.description,
    openGraph: { title: `${category.name} | AlfaMarine`, description: category.description, images: [category.image] },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const others = categories.filter((item) => item.slug !== category.slug).slice(0, 4)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="px-2 pb-2 sm:px-4 sm:pb-4">
          <div className="relative mx-auto grid max-w-[1600px] overflow-hidden rounded-2xl bg-abyss text-abyss-foreground lg:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-10 lg:p-14">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-xs text-abyss-foreground/60">
                  <li>
                    <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-accent">
                      <ArrowLeft className="size-3" aria-hidden="true" />
                      Ana səhifə
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-abyss-foreground">
                    {category.name}
                  </li>
                </ol>
              </nav>
              <div>
                <h1 className="animate-rise text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-7xl">
                  {category.name}
                </h1>
                <p
                  className="animate-rise mt-6 max-w-md text-pretty leading-relaxed text-abyss-foreground/75"
                  style={{ animationDelay: '150ms' }}
                >
                  {category.description}
                </p>
                <Link
                  href="#elaqe"
                  className="animate-rise group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-all hover:gap-3 hover:bg-abyss-foreground hover:text-abyss"
                  style={{ animationDelay: '300ms' }}
                >
                  Qiymət və mövcudluğu soruş
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-auto lg:min-h-[70svh]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="animate-kenburns object-cover"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="alt-title" className="px-4 py-20 sm:px-6 lg:py-28">
          <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 id="alt-title" className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
                Alt kateqoriyalar
              </h2>
              <p className="mt-4 max-w-sm text-pretty text-muted-foreground">
                Bütün məhsullar ofisimizdə nümayiş olunur. Ölçü və model seçimi üçün yaxınlaşın və ya sorğu göndərin.
              </p>
            </Reveal>
            <ul className="border-t border-foreground/15 lg:col-span-7 lg:col-start-6">
              {category.items.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 60} className="border-b border-foreground/15">
                  <Link
                    href="#elaqe"
                    className="group flex items-baseline gap-6 py-6 transition-colors hover:text-accent"
                  >
                    <span className="font-serif text-sm tabular-nums text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-2xl font-light transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                      {item}
                    </span>
                    <ArrowRight
                      className="ml-auto size-5 self-center opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-2 pb-20 sm:px-4 lg:pb-28">
          <div className="mx-auto max-w-[1600px]">
            <h2 className="mb-6 px-2 font-serif text-3xl font-light tracking-tight">Digər kateqoriyalar</h2>
            <CategoryGrid
              items={others}
              headingId="diger-kateqoriyalar"
              tileClassName="aspect-[3/4] sm:aspect-[4/3]"
            />
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
