import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Handles scrolling on navigation:
 *  - `/#section` scrolls to that section (waiting for the page to mount after a route transition)
 *  - a new pathname without a hash scrolls to the top
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef(pathname)

  useEffect(() => {
    const samePage = prevPath.current === pathname
    prevPath.current = pathname

    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let raf = 0
    const start = performance.now()
    const tryScroll = () => {
      const el = document.getElementById(id)
      if (el) {
        if (id === 'home') window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'instant' as ScrollBehavior })
        else el.scrollIntoView({ behavior: samePage ? 'smooth' : ('instant' as ScrollBehavior), block: 'start' })
        return
      }
      if (performance.now() - start < 1500) raf = requestAnimationFrame(tryScroll)
    }
    // Small delay lets an exiting page finish its transition
    const t = window.setTimeout(tryScroll, samePage ? 0 : 60)
    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf)
    }
  }, [pathname, hash, key])

  return null
}
