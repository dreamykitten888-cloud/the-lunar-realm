'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ScrollReveal, ScrollRevealGroup } from '@/components/ScrollReveal'

// Placeholder moodboard items (will come from Sanity CMS later)
// scale: 1.5 = larger fill (Moonlit Garden, City Glow, Nebula Dust); 1.35 = smaller fill (Down the Rabbit Hole, Feline Dreams, Luna)
const moodItems = [
  { id: '1', image: '/assets/bubble_philosophy.png', title: 'Moonlit Garden', subtitle: 'Ethereal light', category: 'Nature', scale: 1.5 },
  { id: '2', image: '/assets/bubble_fables.png', title: 'Feline Dreams', subtitle: 'Cat nap cosmos', category: 'Feline', scale: 1.35 },
  { id: '3', image: '/assets/bubble_cosmic.png', title: 'Nebula Dust', subtitle: 'Cosmic shimmer', category: 'Space', scale: 1.5 },
  { id: '4', image: '/assets/bubble_urban.png', title: 'City Glow', subtitle: 'Neon reflections', category: 'Urban', scale: 1.5 },
  { id: '5', image: '/assets/bubble_rabbit.png', title: 'Down the Rabbit Hole', subtitle: 'Wonderland vibes', category: 'Fantasy', scale: 1.06 },
  { id: '6', image: '/assets/moon.png', title: 'Luna', subtitle: 'Crescent whisper', category: 'Space', scale: 1.35 },
]

const categories = ['All', 'Nature', 'Feline', 'Space', 'Urban', 'Fantasy']

export default function MoodboardPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [viewMode, setViewMode] = useState<'freeform' | 'grid'>('grid')

  const filtered = activeCategory === 'All'
    ? moodItems
    : moodItems.filter(item => item.category === activeCategory)

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Page header */}
      <ScrollReveal direction="down" distance={20}>
        <header className="mb-8">
          <h1 className="text-3xl md:text-5xl font-light text-[var(--text-primary)] mb-2 tracking-wide">
            Moodboard
          </h1>
          <p className="text-sm text-[var(--text-muted)] italic">
            A curated collection of vibes, textures, and cosmic inspiration.
          </p>
        </header>
      </ScrollReveal>

      {/* Controls bar */}
      <ScrollReveal delay={0.15}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8
                        bg-[var(--bg-card)] rounded-full px-4 py-3 border border-[var(--accent)]/10
                        shadow-[0_2px_12px_rgba(232,160,180,0.06)]">
          {/* Category filters */}
          <div className="flex flex-wrap gap-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300
                           ${activeCategory === cat
                             ? 'bg-[var(--accent)] text-white shadow-[0_2px_8px_rgba(232,160,180,0.3)]'
                             : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent)]/10'
                           }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <button
            onClick={() => setViewMode(v => v === 'grid' ? 'freeform' : 'grid')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium
                       text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                       border border-[var(--accent)]/20 hover:border-[var(--accent)]/40
                       transition-all duration-300"
          >
            {viewMode === 'grid' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="7" cy="7" r="4" /><circle cx="17" cy="12" r="3" /><circle cx="8" cy="18" r="3.5" />
              </svg>
            )}
            {viewMode === 'grid' ? 'Grid' : 'Freeform'}
          </button>
        </div>
      </ScrollReveal>

      {/* Grid view */}
      {viewMode === 'grid' ? (
        <ScrollRevealGroup
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          stagger={0.08}
        >
          {filtered.map(item => (
            <div key={item.id} className="group cursor-pointer text-center">
              <div
                className="relative w-full aspect-square rounded-full overflow-hidden mb-3
                            ring-2 ring-[var(--accent)]/30 ring-inset
                            group-hover:shadow-[0_4px_20px_rgba(232,160,180,0.25)]
                            group-hover:scale-105
                            transition-all duration-500 ease-out">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={`${item.image.includes('moon.png') ? 'object-contain object-[80%_50%] p-4' : 'object-cover'} ${item.scale === 1.5 ? 'scale-150 group-hover:scale-[1.65]' : item.scale === 1.35 ? 'scale-[1.35] group-hover:scale-150' : 'scale-[1.06] group-hover:scale-[1.2]'} transition-transform duration-500`}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>
              <h3 className="text-xs font-semibold text-[var(--text-primary)] mb-0.5
                             group-hover:text-[var(--accent)] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-[0.6rem] text-[var(--text-muted)] italic">
                {item.subtitle}
              </p>
            </div>
          ))}
        </ScrollRevealGroup>
      ) : (
        /* Freeform / scattered view */
        <div className="relative min-h-[600px]">
          {filtered.map((item, i) => {
            const positions = [
              { top: '5%', left: '10%', size: 140 },
              { top: '15%', left: '45%', size: 180 },
              { top: '8%', right: '12%', size: 120 },
              { top: '45%', left: '25%', size: 200 },
              { top: '50%', right: '20%', size: 150 },
              { top: '70%', left: '5%', size: 110 },
            ]
            const pos = positions[i % positions.length]
            return (
              <div
                key={item.id}
                className="absolute group cursor-pointer animate-float-gentle"
                style={{
                  top: pos.top,
                  left: pos.left,
                  right: pos.right,
                  width: pos.size,
                  height: pos.size,
                  animationDelay: `${i * 0.8}s`,
                }}
              >
                <div
                  className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[var(--accent)]/30 ring-inset
                              group-hover:shadow-[0_6px_30px_rgba(232,160,180,0.3)]
                              group-hover:scale-110
                              transition-all duration-500 ease-out">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={`${item.image.includes('moon.png') ? 'object-contain object-[80%_50%] p-4' : 'object-cover'} ${item.scale === 1.5 ? 'scale-150 group-hover:scale-[1.65]' : item.scale === 1.35 ? 'scale-[1.35] group-hover:scale-150' : 'scale-[1.06] group-hover:scale-[1.2]'} transition-transform duration-500`}
                    sizes="200px"
                  />
                </div>
                {/* Tooltip on hover */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                text-[0.6rem] text-[var(--text-primary)] font-medium
                                bg-[var(--bg-card)] px-2 py-0.5 rounded-full
                                border border-[var(--accent)]/20
                                shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
                  {item.title}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
