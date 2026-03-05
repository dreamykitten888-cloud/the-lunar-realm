import Link from 'next/link'
import Image from 'next/image'

interface PostCardProps {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  coverImage: string
  basePath?: string
}

export function PostCard({
  slug,
  title,
  excerpt,
  category,
  date,
  coverImage,
  basePath = '/thoughts',
}: PostCardProps) {
  return (
    <Link
      href={`${basePath}/${slug}`}
      className="group block bg-[var(--bg-card)] rounded-2xl overflow-hidden
                 border border-[var(--accent)]/10 hover:border-[var(--accent)]/30
                 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(232,160,180,0.15)]
                 transition-all duration-400"
    >
      {/* Cover image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category + Date row (mfm.space style) */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[0.6rem] uppercase tracking-wider font-semibold
                          text-[var(--accent)] bg-[var(--accent)]/10 rounded-full px-2 py-0.5">
            {category}
          </span>
          <span className="text-[0.6rem] text-[var(--text-muted)]">
            {date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 leading-snug
                       group-hover:text-[var(--accent)] transition-colors duration-300">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-[0.7rem] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
          {excerpt}
        </p>
      </div>
    </Link>
  )
}
