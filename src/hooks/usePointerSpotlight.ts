import { useEffect } from 'react'

/**
 * Feeds pointer coordinates into CSS custom properties (--spot-x / --spot-y)
 * for any element marked with `data-spotlight`. One global listener keeps it
 * cheap across every card on the page.
 */
export function usePointerSpotlight() {
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const target = event.target
      if (!(target instanceof Element)) return
      const card = target.closest<HTMLElement>('[data-spotlight]')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])
}
