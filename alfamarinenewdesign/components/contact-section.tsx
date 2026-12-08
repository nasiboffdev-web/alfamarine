import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'
import { contact } from '@/lib/site-data'

export function ContactSection() {
  const details = [
    { icon: Phone, label: 'Telefon', value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: 'E-poçt', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Ünvan', value: contact.address, href: contact.mapHref },
    { icon: Clock, label: 'İş saatları', value: contact.hours },
  ]

  return (
    <section
      id="elaqe"
      aria-labelledby="elaqe-title"
      className="scroll-mt-20 bg-abyss px-4 py-24 text-abyss-foreground sm:px-6 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-abyss-foreground/60">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Əlaqə
          </p>
          <h2
            id="elaqe-title"
            className="text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Növbəti dalışınızı <em className="text-accent">birlikdə</em> planlayaq.
          </h2>

          <ul className="mt-12 flex flex-col">
            {details.map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-[0.2em] text-abyss-foreground/50">{item.label}</span>
                    <span className="text-lg">{item.value}</span>
                  </span>
                  {item.href && (
                    <ArrowUpRight
                      className="ml-auto size-5 shrink-0 text-abyss-foreground/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  )}
                </>
              )
              return (
                <li key={item.label} className="border-t border-abyss-foreground/10 last:border-b">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="group flex items-start gap-4 py-5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 py-5">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
