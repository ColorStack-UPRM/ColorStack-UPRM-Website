import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const userScrollEvents = ['wheel', 'touchstart', 'keydown'] as const

function scrollToTarget(target: HTMLElement) {
  const header = document.querySelector('header')
  let offset = 24

  if (header) {
    const { position } = getComputedStyle(header)
    if (position === 'sticky' || position === 'fixed') {
      offset += header.getBoundingClientRect().height
    }
  }

  window.scrollTo({
    top: window.scrollY + target.getBoundingClientRect().top - offset,
    behavior: 'auto',
  })
}

export default function ScrollToAnchor() {
  const { pathname, hash, key } = useLocation()

  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    if (!target.hasAttribute('tabindex')) target.tabIndex = -1
    target.focus({ preventScroll: true })
    scrollToTarget(target)

    // Web fonts can reflow the page after the first scroll on a cold load.
    // Realign once they are ready, unless the visitor has already moved on.
    let active = true
    const stop = () => {
      active = false
    }
    for (const event of userScrollEvents) {
      window.addEventListener(event, stop, { once: true, passive: true })
    }
    document.fonts.ready.then(() => {
      if (active) scrollToTarget(target)
    })

    return () => {
      stop()
      for (const event of userScrollEvents) {
        window.removeEventListener(event, stop)
      }
    }
  }, [pathname, hash, key])

  return null
}
