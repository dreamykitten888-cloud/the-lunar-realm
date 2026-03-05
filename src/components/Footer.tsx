import Link from 'next/link'

export function Footer() {
  return (
    <footer className="text-center py-8 relative z-10">
      {/* Decorative line */}
      <div className="deco-line mb-6" />

      {/* Social links */}
      <div className="flex justify-center gap-3 mb-4">
        {[
          { label: 'IG', title: 'Instagram', href: '#' },
          { label: 'TT', title: 'TikTok', href: '#' },
          { label: '@', title: 'Contact', href: '#' },
        ].map(social => (
          <Link
            key={social.label}
            href={social.href}
            title={social.title}
            className="w-8 h-8 rounded-full bg-[var(--accent)]/30 flex items-center justify-center
                       text-xs text-[var(--text-primary)] hover:bg-[var(--accent)]/60
                       hover:-translate-y-0.5 transition-all duration-300"
          >
            {social.label}
          </Link>
        ))}
      </div>

      <p className="text-[0.65rem] text-[var(--text-muted)] tracking-wider">
        &copy; 2026 The Lunar Realm
      </p>
    </footer>
  )
}
