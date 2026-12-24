import { useLayoutEffect, type RefObject } from 'react'

// Native fragment scrolling (direct URLs, back/forward) reads this through
// scroll-padding-top. Matches the 24px gap used by ScrollToAnchor.
export default function useHeaderClearance(
  headerRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const root = document.documentElement
    const update = () =>
      root.style.setProperty(
        '--header-clearance',
        `${header.getBoundingClientRect().height + 24}px`,
      )

    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--header-clearance')
    }
  }, [headerRef])
}
