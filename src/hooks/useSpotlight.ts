import { useEffect } from 'react'

/**
 * One document-level listener drives every `.spotlight` element: it moves the
 * element's glow (--mx / --my) to the pointer. Mouse and pen only.
 */
export function useSpotlight() {
  useEffect(() => {
    function onMove(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      const el = (event.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}
