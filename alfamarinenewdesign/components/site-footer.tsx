import Link from 'next/link'
import { Logo } from '@/components/logo'
import { categories, contact, navLinks } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="bg-abyss px-4 text-abyss-foreground sm:px-6">
      <div className="mx-auto max-w-[1600px] border-t border-abyss-foreground/10 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-abyss-foreground/60">
              Beuchat brendinin Azərbaycanda rəsmi distributoru. Dalğıc, nizə ovu, üzgüçülük və dəniz avadanlığı.
            </p>
          </div>

          <nav aria-label="Kateqoriyalar" className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-abyss-foreground/50">Kateqoriyalar</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/kateqoriya/${category.slug}`}
                    className="text-abyss-foreground/80 transition-colors hover:text-accent"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Səhifələr" className="md:col-span-2">
            <h2 className="text-xs uppercase tracking-[0.2em] text-abyss-foreground/50">Səhifələr</h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-abyss-foreground/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="text-xs uppercase tracking-[0.2em] text-abyss-foreground/50">Əlaqə</h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-abyss-foreground/80">
              <li>
                <a href={contact.phoneHref} className="transition-colors hover:text-accent">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-accent">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none font-serif text-[18vw] font-light italic leading-[0.8] tracking-tighter text-abyss-foreground/[0.06]"
        >
          AlfaMarine
        </p>

        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-abyss-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} AlfaMarine. Bütün hüquqlar qorunur.</p>
          <p>{contact.address}</p>
        </div>
      </div>
    </footer>
  )
}
