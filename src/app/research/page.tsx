import { PostCard } from '@/components/PostCard'
import { ScrollReveal, ScrollRevealGroup } from '@/components/ScrollReveal'

// Placeholder data (will come from Sanity CMS later)
const articles = [
  {
    slug: 'feline-physics',
    title: 'Feline Physics & Theories',
    excerpt: 'Why do cats always land on their feet? The physics might surprise you.',
    category: 'Science',
    date: 'Feb 18 26',
    coverImage: '/assets/bubble_cosmic.png',
  },
  {
    slug: 'stellar-stories',
    title: 'Stellar Stories & Lore',
    excerpt: 'Ancient civilizations saw cats in the constellations. Here is what they saw.',
    category: 'Lore',
    date: 'Feb 12 26',
    coverImage: '/assets/bubble_philosophy.png',
  },
  {
    slug: 'cosmic-chemistry',
    title: 'Cosmic Chemistry',
    excerpt: 'The elements that make up nail polish also exist in nebulae.',
    category: 'Science',
    date: 'Feb 06 26',
    coverImage: '/assets/bubble_urban.png',
  },
  {
    slug: 'lunar-cycles-and-creativity',
    title: 'Lunar Cycles & Creativity',
    excerpt: 'Tracking creative output against moon phases. The data is fascinating.',
    category: 'Research',
    date: 'Jan 30 26',
    coverImage: '/assets/bubble_fables.png',
  },
]

export default function ResearchPage() {
  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Page header */}
      <ScrollReveal direction="down" distance={20}>
        <header className="mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-light text-[var(--text-primary)] mb-3 tracking-wide">
            Cosmic Research
          </h1>
          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Deep dives into feline physics, stellar lore, and the science hiding in everyday beauty.
          </p>
        </header>
      </ScrollReveal>

      <div className="deco-line mb-10" />

      {/* Article grid */}
      <ScrollRevealGroup
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        stagger={0.1}
      >
        {articles.map(article => (
          <PostCard
            key={article.slug}
            slug={article.slug}
            title={article.title}
            excerpt={article.excerpt}
            category={article.category}
            date={article.date}
            coverImage={article.coverImage}
            basePath="/research"
          />
        ))}
      </ScrollRevealGroup>
    </div>
  )
}
