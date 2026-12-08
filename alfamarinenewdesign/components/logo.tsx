import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Alfa Motors — ana səhifə"
      className={cn(
        'inline-flex items-center',
        inverted && 'rounded-xl bg-white px-3 py-2',
        className,
      )}
    >
      <Image
        src="/images/logo.png"
        alt="Alfa Motors"
        width={890}
        height={203}
        priority={!inverted}
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  )
}
