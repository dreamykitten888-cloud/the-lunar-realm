'use client'

import { useState, useRef, useEffect } from 'react'

// Ambient music player - fixed bottom-right
// Add your own audio file to /public/audio/ambient.mp3
export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element on mount
    const audio = new Audio('/audio/ambient.mp3')
    audio.loop = true
    audio.volume = 0.3
    audio.preload = 'none'

    audio.addEventListener('canplaythrough', () => setIsLoaded(true))
    audio.addEventListener('error', () => {
      // Audio file doesn't exist yet, show player anyway for UI
      setIsLoaded(true)
    })

    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(() => {
        // Autoplay blocked or file missing, that's fine
      })
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="music-player">
      <button
        onClick={togglePlay}
        className="music-btn"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          // Pause icon
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
            <rect x="1" y="0" width="3" height="12" rx="1" />
            <rect x="6" y="0" width="3" height="12" rx="1" />
          </svg>
        ) : (
          // Play icon
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
            <path d="M1 0.5 L9.5 6 L1 11.5 Z" />
          </svg>
        )}
      </button>

      {/* Animated sound bars */}
      <div className={`music-bars ${!isPlaying ? 'paused' : ''}`}>
        <div className="music-bar" />
        <div className="music-bar" />
        <div className="music-bar" />
        <div className="music-bar" />
      </div>

      <span className="text-[0.6rem] text-[var(--text-muted)] font-medium tracking-wider uppercase">
        {isPlaying ? 'Playing' : 'Ambient'}
      </span>
    </div>
  )
}
