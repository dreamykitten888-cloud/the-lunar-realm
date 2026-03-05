import { PostCard } from '@/components/PostCard'
import { ScrollReveal, ScrollRevealGroup } from '@/components/ScrollReveal'

// Placeholder data (will come from Sanity CMS later)
const posts = [
  {
    slug: 'philosophy-of-moonlight',
    title: 'Philosophy of Moonlight',
    excerpt: 'Exploring the intersection of lunar cycles and creative thinking.',
    category: 'Philosophy',
    date: 'Feb 20 26',
    coverImage: '/assets/bubble_philosophy.png',
  },
  {
    slug: 'feline-fables-chapter-one',
    title: 'Feline Fables: Chapter One',
    excerpt: 'The story of a cat who discovered the universe in a cardboard box.',
    category: 'Fable',
    date: 'Feb 15 26',
    coverImage: '/assets/bubble_fables.png',
  },
  {
    slug: 'urban-musings-on-light',
    title: 'Urban Musings on Light',
    excerpt: 'How city streetlights create accidental constellations.',
    category: 'Musing',
    date: 'Feb 10 26',
    coverImage: '/assets/bubble_urban.png',
  },
  {
    slug: 'cosmic-dust-and-daily-life',
    title: 'Cosmic Dust & Daily Life',
    excerpt: 'We are made of star stuff, and so are our morning routines.',
    category: 'Cosmic',
    date: 'Feb 05 26',
    coverImage: '/assets/bubble_cosmic.png',
  },
  {
    slug: 'the-rabbit-hole-begins',
    title: 'The Rabbit Hole Begins',
    excerpt: 'Falling down curiosity spirals and coming out with new perspectives.',
    category: 'Blog',
    date: 'Jan 28 26',
    coverImage: '/assets/bubble_rabbit.png',
  },
  {
    slug: 'on-the-nature-of-charm',
    title: 'On the Nature of Charm',
    excerpt: 'What makes something charming? A meditation on small beautiful things.',
    category: 'Philosophy',
    date: 'Jan 20 26',
    coverImage: '/assets/bubble_philosophy.png',
  },
]

export default function ThoughtsPage() {
  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Page header */}
      <ScrollReveal direction="down" distance={20}>
        <header className="mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-light text-[var(--text-primary)] mb-3 tracking-wide">
            Cosmic Thoughts
          </h1>
          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Musings on philosophy, feline fables, urban observations, and the cosmic threads that connect them all.
          </p>
        </header>
      </ScrollReveal>

      {/* Decorative line */}
      <div className="deco-line mb-10" />

      {/* Post grid */}
      <ScrollRevealGroup
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        stagger={0.1}
      >
        {posts.map(post => (
          <PostCard
            key={post.slug}
            slug={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            category={post.category}
            date={post.date}
            coverImage={post.coverImage}
          />
        ))}
      </ScrollRevealGroup>
    </div>
  )
}
