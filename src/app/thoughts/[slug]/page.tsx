import Link from 'next/link'
import Image from 'next/image'

// Placeholder - will be dynamic with Sanity CMS later
const postData: Record<string, { title: string; category: string; date: string; coverImage: string; body: string }> = {
  'philosophy-of-moonlight': {
    title: 'Philosophy of Moonlight',
    category: 'Philosophy',
    date: 'February 20, 2026',
    coverImage: '/assets/bubble_philosophy.png',
    body: `The moon doesn't generate its own light. It reflects. And maybe that's the most honest thing any of us can do: take what the universe gives us and cast it back in a way only we can.

There's a Japanese concept called "tsukimi," or moon-viewing. It's not about studying the moon scientifically. It's about sitting with it. Letting its light wash over you without needing to name what you feel.

We live in a world obsessed with generating. Generating content, generating revenue, generating ideas on demand. But the moon reminds us that reflection is its own form of brilliance.

The next time you feel pressure to be original, remember: the moon has been reflecting the same sun for 4.5 billion years, and we still look up at it in wonder.

Some thoughts are not meant to be original. They're meant to be felt.`,
  },
}

// Generate static params for build
export function generateStaticParams() {
  return Object.keys(postData).map(slug => ({ slug }))
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = postData[params.slug]

  if (!post) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
        <Link href="/thoughts" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
          &larr; return
        </Link>
        <h1 className="text-2xl mt-8 text-[var(--text-primary)]">Post not found</h1>
      </div>
    )
  }

  return (
    <article className="pt-24 pb-16 px-4 max-w-3xl mx-auto">
      {/* Back link - mfm.space style */}
      <Link
        href="/thoughts"
        className="inline-block text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]
                   transition-colors duration-300 mb-8"
      >
        &larr; return
      </Link>

      {/* Category + Date */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs uppercase tracking-wider font-semibold
                        text-[var(--accent)] bg-[var(--accent)]/10 rounded-full px-3 py-1">
          {post.category}
        </span>
        <span className="text-xs text-[var(--text-muted)]">{post.date}</span>
      </div>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-light text-[var(--text-primary)] mb-8 leading-tight tracking-wide">
        {post.title}
      </h1>

      {/* Cover image */}
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Body text - clean reading layout */}
      <div className="space-y-6">
        {post.body.split('\n\n').map((paragraph, i) => (
          <p
            key={i}
            className="text-base md:text-[1.05rem] text-[var(--text-primary)] leading-[1.8] tracking-wide"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Bottom decorative line */}
      <div className="deco-line mt-12" />

      {/* Bottom return */}
      <Link
        href="/thoughts"
        className="inline-block text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]
                   transition-colors duration-300 mt-8"
      >
        &larr; return
      </Link>
    </article>
  )
}
