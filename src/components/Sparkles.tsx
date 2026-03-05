'use client'

const sparkleData = [
  { top: '8%', left: '15%', dur: '3.2s', delay: '0.1s' },
  { top: '12%', left: '55%', dur: '2.8s', delay: '0.8s' },
  { top: '20%', right: '20%', dur: '3.5s', delay: '0.3s' },
  { top: '35%', left: '30%', dur: '2.6s', delay: '1.2s' },
  { top: '45%', right: '35%', dur: '3.1s', delay: '0.6s' },
  { top: '60%', left: '20%', dur: '2.9s', delay: '0.4s' },
  { top: '70%', right: '15%', dur: '3.4s', delay: '1.0s' },
  { top: '80%', left: '45%', dur: '2.7s', delay: '0.2s' },
  { top: '15%', left: '75%', dur: '3.0s', delay: '0.9s' },
  { top: '50%', left: '65%', dur: '3.3s', delay: '0.5s' },
]

export function Sparkles() {
  return (
    <>
      {sparkleData.map((s, i) => (
        <div
          key={i}
          className="sparkle"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            ['--dur' as string]: s.dur,
            ['--delay' as string]: s.delay,
          }}
        />
      ))}
    </>
  )
}
