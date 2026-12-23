'use client'
import { usePathname } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Component, useEffect, useState, type ReactNode } from 'react'

// The canvas is client-only and loaded after hydration, so it never affects
// server rendering. The static gradient below stays as the fallback.
const Background3DCanvas = dynamic(() => import('./Background3DCanvas'), { ssr: false, loading: () => null })

const STORAGE_KEY = 'nv-motion-paused'

class SilentBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() {}
  render() { return this.state.failed ? null : this.props.children }
}

export default function Background3D() {
  const route = usePathname()
  const [dark, setDark] = useState(false)
  const [paused, setPaused] = useState(false)
  const [canMove, setCanMove] = useState(false)

  // The choice is remembered between visits. With reduced motion the globe is already still,
  // so the button is not shown.
  useEffect(() => {
    const root = document.documentElement
    const syncTheme = () => setDark(root.dataset.theme !== 'light')
    const observer = new MutationObserver(syncTheme)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    syncTheme()
    try { setPaused(localStorage.getItem(STORAGE_KEY) === '1') } catch {}
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setCanMove(!motion.matches)
    update()
    motion.addEventListener?.('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener?.('change', update)
    }
  }, [])

  if (!dark || route === "/" || route === "/en") return null

  const toggle = () => {
    const next = !paused
    setPaused(next)
    try { localStorage.setItem(STORAGE_KEY, next ? '1' : '0') } catch {}
  }

  return (
    <>
      <div className="bg-3d" aria-hidden="true">
        <div className="bg-3d-fallback" />
        <SilentBoundary><Background3DCanvas paused={paused} /></SilentBoundary>
        <div className="bg-3d-veil" />
      </div>
      {canMove && (
        <button type="button" className="motion-toggle" aria-pressed={paused} onClick={toggle}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
          </svg>
          <span>{paused ? 'Retomar animação' : 'Pausar animação'}</span>
        </button>
      )}
    </>
  )
}
