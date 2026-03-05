'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
  duration?: number
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 40,
  duration = 0.7,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Set initial hidden state
    el.style.opacity = '0'
    el.style.transition = `opacity ${duration}s ease ${delay}s, transform ${duration}s ease ${delay}s`

    const translateMap = {
      up: `translateY(${distance}px)`,
      down: `translateY(-${distance}px)`,
      left: `translateX(${distance}px)`,
      right: `translateX(-${distance}px)`,
      none: 'none',
    }
    el.style.transform = translateMap[direction]

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'none'
          observer.unobserve(el)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, direction, distance, duration])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

// Batch reveal for lists/grids - staggers children
export function ScrollRevealGroup({
  children,
  className = '',
  stagger = 0.08,
  direction = 'up' as const,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const items = Array.from(container.children) as HTMLElement[]

    items.forEach((item, i) => {
      item.style.opacity = '0'
      item.style.transition = `opacity 0.6s ease ${i * stagger}s, transform 0.6s ease ${i * stagger}s`
      const dist = 30
      if (direction === 'up') item.style.transform = `translateY(${dist}px)`
      else if (direction === 'down') item.style.transform = `translateY(-${dist}px)`
      else if (direction === 'left') item.style.transform = `translateX(${dist}px)`
      else item.style.transform = `translateX(-${dist}px)`
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach(item => {
            item.style.opacity = '1'
            item.style.transform = 'none'
          })
          observer.unobserve(container)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [stagger, direction])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
