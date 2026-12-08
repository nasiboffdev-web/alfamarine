'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { slides } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const SLIDE_DURATION = 6500

export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  const go = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
  }, [])

  const running = !paused && !hovered

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => go(active + 1), SLIDE_DURATION)
    return () => window.clearTimeout(timer)
  }, [active, running, go])

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') go(active + 1)
    if (event.key === 'ArrowLeft') go(active - 1)
  }

  return (
    <section
      aria-roledescription="karusel"
      aria-label="Əsas təkliflər"
      className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-abyss text-abyss-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={onKeyDown}
    >
      {slides.map((slide, index) => {
        const isActive = index === active
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slayd"
            aria-label={`${index + 1} / ${slides.length}`}
            aria-hidden={!isActive}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000 ease-out',
              isActive ? 'z-10 opacity-100' : 'z-0 opacity-0',
            )}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={cn('object-cover', isActive && 'animate-kenburns')}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-abyss/85 via-abyss/40 to-transparent"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent" />

            {isActive && (
              <div className="relative flex h-full flex-col justify-end p-5 pt-12 sm:p-8 lg:justify-center lg:p-14">
                <div className="max-w-2xl">
                  <p className="animate-rise mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-abyss-foreground/80 sm:text-xs">
                    <span aria-hidden="true" className="h-px w-8 bg-accent" />
                    {slide.eyebrow}
                  </p>
                  <h2
                    className="animate-rise text-balance font-serif text-4xl font-light leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
                    style={{ animationDelay: '120ms' }}
                  >
                    {slide.title} <em className="text-accent">{slide.accent}</em>
                  </h2>
                  <p
                    className="animate-rise mt-4 hidden max-w-md text-pretty text-sm leading-relaxed text-abyss-foreground/80 sm:block sm:text-base"
                    style={{ animationDelay: '240ms' }}
                  >
                    {slide.description}
                  </p>
                  <div className="animate-rise mt-5 flex flex-wrap items-center gap-3 sm:mt-7" style={{ animationDelay: '360ms' }}>
                    <Link
                      href={slide.cta.href}
                      tabIndex={isActive ? 0 : -1}
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-all hover:gap-3 hover:bg-abyss-foreground hover:text-abyss sm:px-6 sm:py-3"
                    >
                      {slide.cta.label}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/#elaqe"
                      tabIndex={isActive ? 0 : -1}
                      className="hidden rounded-full border border-abyss-foreground/30 px-6 py-3 text-sm font-medium transition-colors hover:border-abyss-foreground hover:bg-abyss-foreground/10 sm:inline-flex"
                    >
                      Məsləhət al
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}

      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8">
        <p className="mr-2 hidden font-serif text-sm tabular-nums text-abyss-foreground/80 sm:block" aria-live="polite">
          <span className="text-2xl text-abyss-foreground">{String(active + 1).padStart(2, '0')}</span>
          <span className="mx-1">/</span>
          {String(slides.length).padStart(2, '0')}
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Avtomatik keçidi başlat' : 'Avtomatik keçidi dayandır'}
          className="hidden size-10 items-center justify-center rounded-full border border-abyss-foreground/25 bg-abyss/30 backdrop-blur transition-colors hover:bg-abyss-foreground hover:text-abyss sm:inline-flex"
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Əvvəlki slayd"
          className="inline-flex size-10 items-center justify-center rounded-full border border-abyss-foreground/25 bg-abyss/30 backdrop-blur transition-colors hover:bg-abyss-foreground hover:text-abyss"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Növbəti slayd"
          className="inline-flex size-10 items-center justify-center rounded-full border border-abyss-foreground/25 bg-abyss/30 backdrop-blur transition-colors hover:bg-abyss-foreground hover:text-abyss"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="absolute left-5 top-5 z-20 flex gap-2 sm:left-auto sm:right-8 sm:top-8">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => go(index)}
            aria-label={`${index + 1}-ci slayda keç`}
            aria-current={index === active}
            className="group relative h-6 w-10 sm:w-14"
          >
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-abyss-foreground/25">
              {index === active ? (
                <span
                  key={`${active}-${running}`}
                  className={cn('absolute inset-0 bg-abyss-foreground', running && 'animate-slide-progress')}
                  style={running ? { animationDuration: `${SLIDE_DURATION}ms` } : undefined}
                />
              ) : (
                <span className="absolute inset-0 origin-left scale-x-0 bg-abyss-foreground/60 transition-transform group-hover:scale-x-100" />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
