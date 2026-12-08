'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { categories, contact } from '@/lib/site-data'

const fieldClass =
  'w-full rounded-xl border border-abyss-foreground/15 bg-abyss-foreground/5 px-4 py-3.5 text-base text-abyss-foreground placeholder:text-abyss-foreground/40 transition-colors focus:border-accent focus:bg-abyss-foreground/10 focus:outline-none'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const topic = String(data.get('topic') ?? '')
    const message = String(data.get('message') ?? '').trim()

    const subject = `Sorğu: ${topic} — ${name}`
    const body = `Ad: ${name}\nTelefon: ${phone}\nKateqoriya: ${topic}\n\n${message}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-abyss-foreground/10 bg-abyss-foreground/[0.03] p-6 sm:p-10"
    >
      <div>
        <h3 className="font-serif text-3xl font-light">Sorğu göndərin</h3>
        <p className="mt-2 text-sm text-abyss-foreground/60">
          Qiymət, mövcudluq və ölçü barədə bir iş günü ərzində cavab veririk.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-abyss-foreground/70">Adınız</span>
          <input name="name" required autoComplete="name" className={fieldClass} placeholder="Ad Soyad" />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-abyss-foreground/70">Telefon</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+()\s-]{7,}"
            className={fieldClass}
            placeholder="+994 __ ___ __ __"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-abyss-foreground/70">Maraqlandığınız kateqoriya</span>
        <select name="topic" className={fieldClass} defaultValue={categories[0].name}>
          {categories.map((category) => (
            <option key={category.slug} value={category.name} className="bg-abyss">
              {category.name}
            </option>
          ))}
          <option value="Servis və təmir" className="bg-abyss">
            Servis və təmir
          </option>
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-abyss-foreground/70">Mesaj</span>
        <textarea
          name="message"
          rows={4}
          required
          minLength={5}
          className={`${fieldClass} resize-none`}
          placeholder="Məsələn: 5 mm kostyum, ölçü L, Xəzər üçün"
        />
      </label>

      <button
        type="submit"
        className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-medium text-accent-foreground transition-all hover:gap-3 hover:bg-abyss-foreground hover:text-abyss"
      >
        {sent ? (
          <>
            <Check className="size-4" aria-hidden="true" />
            E-poçt proqramı açıldı
          </>
        ) : (
          <>
            Göndər
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="text-xs text-abyss-foreground/50" aria-live="polite">
        {sent
          ? `Proqram açılmadısa, birbaşa ${contact.email} ünvanına yazın.`
          : 'Göndər düyməsi e-poçt proqramınızı hazır mesajla açır.'}
      </p>
    </form>
  )
}
