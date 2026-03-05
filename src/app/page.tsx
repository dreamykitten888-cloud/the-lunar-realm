import Image from 'next/image'
import { Bubble } from '@/components/Bubble'

const bubbles = [
  {
    href: '/thoughts',
    image: '/assets/bubble_philosophy.png',
    label: 'My Philosophy',
    position: 'top-[6%] left-[6%] w-[120px] h-[120px] md:w-[210px] md:h-[210px]',
  },
  {
    href: '/thoughts',
    image: '/assets/bubble_fables.png',
    label: 'Feline Fables',
    position: 'top-[29%] md:top-[29%] left-1/2 -ml-[70px] md:-ml-[110px] w-[140px] h-[140px] md:w-[220px] md:h-[220px]',
  },
  {
    href: '/thoughts',
    image: '/assets/bubble_urban.png',
    label: 'Urban Musings',
    position: 'top-[6%] md:top-[7%] right-[3%] md:right-[6%] w-[120px] h-[120px] md:w-[200px] md:h-[200px]',
  },
  {
    href: '/research',
    image: '/assets/bubble_cosmic.png',
    label: 'Cosmic Thoughts',
    position: 'bottom-[16%] md:bottom-[12%] left-[5%] md:left-[10%] w-[110px] h-[110px] md:w-[185px] md:h-[185px]',
  },
  {
    href: '/thoughts',
    image: '/assets/bubble_rabbit.png',
    label: 'Blog: The Rabbit Hole',
    position: 'bottom-[14%] md:bottom-[10%] right-[5%] md:right-[8%] w-[105px] h-[105px] md:w-[180px] md:h-[180px]',
  },
]

const hearts = [
  { top: '40%', left: '5%', size: '13px' },
  { top: '30%', right: '8%', size: '10px' },
  { bottom: '28%', left: '38%', size: '9px' },
  { bottom: '5%', right: '15%', size: '11px' },
]

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image - covers entire page */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/background.png"
          alt=""
          fill
          quality={90}
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
      </div>

      {/* Top decorative line */}
      <div className="deco-line absolute top-6 left-0 right-0 z-10" />

      {/* Main content - starts below navbar */}
      <div className="relative z-10 flex flex-col items-center pt-20 md:pt-24">

        {/* Header: moon + title */}
        <div className="text-center mb-4">
          <Image
            src="/assets/moon.png"
            alt="moon"
            width={65}
            height={65}
            className="mx-auto mb-2 drop-shadow-[0_2px_8px_rgba(232,160,180,0.3)]"
          />
          <h1 className="text-2xl md:text-3xl font-light tracking-[0.15em] uppercase text-[var(--header-color)]">
            The Lunar Realm
          </h1>
        </div>


        {/* Bubble universe */}
        <div className="relative w-full max-w-[880px] mx-auto aspect-[1/0.6] md:aspect-[1/0.55]">
          {/* Constellation overlay */}
          <Image
            src="/assets/constellation.png"
            alt=""
            fill
            quality={90}
            priority
            className="object-cover opacity-50 z-[1] pointer-events-none"
            sizes="(max-width: 880px) 100vw, 880px"
          />

          {/* Bubbles */}
          {bubbles.map((bubble, i) => (
            <Bubble
              key={bubble.label}
              href={bubble.href}
              imageSrc={bubble.image}
              label={bubble.label}
              className={bubble.position}
              animationDelay={i * 0.6}
            />
          ))}

          {/* Hearts */}
          {hearts.map((heart, i) => (
            <div
              key={i}
              className="absolute z-[2] pointer-events-none deco-heart"
              style={{
                top: heart.top,
                left: heart.left,
                right: heart.right,
                bottom: heart.bottom,
                fontSize: heart.size,
              }}
            >
              &#9825;
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="deco-line relative z-10 mb-4" />
    </div>
  )
}
