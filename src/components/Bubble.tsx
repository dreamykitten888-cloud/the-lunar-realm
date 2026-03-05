'use client'

import Link from 'next/link'
import Image from 'next/image'

interface BubbleProps {
  href: string
  imageSrc: string
  label: string
  className?: string
  animationDelay?: number
}

export function Bubble({ href, imageSrc, label, className = '', animationDelay = 0 }: BubbleProps) {
  return (
    <Link
      href={href}
      className={`absolute cursor-pointer z-[3] flex items-center justify-center
                  transition-all duration-500 ease-out
                  hover:scale-[1.08] hover:drop-shadow-[0_6px_24px_rgba(232,160,180,0.45)]
                  animate-float-subtle
                  ${className}`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        animationDelay: `${animationDelay}s`,
      }}
    >
      <Image
        src={imageSrc}
        alt={label}
        fill
        unoptimized
        className="object-contain drop-shadow-[0_4px_15px_rgba(232,160,180,0.3)]"
        sizes="(max-width: 640px) 280px, 440px"
      />
      <span className="absolute -bottom-3 md:-bottom-3 left-1/2 -translate-x-1/2
                       text-[0.5rem] md:text-[0.55rem] font-semibold tracking-wider
                       uppercase text-[var(--text-secondary)] whitespace-nowrap pointer-events-none">
        {label}
      </span>
    </Link>
  )
}
