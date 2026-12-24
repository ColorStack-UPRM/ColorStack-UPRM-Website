import LanguageToggle from './LanguageToggle'
import useActiveHomeSection from '../hooks/useActiveHomeSection'
import useHeaderClearance from '../hooks/useHeaderClearance'
import { useTranslation } from '../i18n/useTranslation'
import { useRef, useState } from 'react'
import Brand from './Brand'
import Button from './Button'
import Container from './Container'
import NavigationLinks from './NavigationLinks'
import { membershipLink, primaryNavigation } from '../config/navigation'

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const activeTo = useActiveHomeSection(headerRef, open)
  useHeaderClearance(headerRef)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeNavigation = () => setOpen(false)

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-20 border-b border-chapter-green/15 bg-chapter-white"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          closeNavigation()
          toggleRef.current?.focus()
        }
      }}
    >
      <Container>
        <div className="flex min-h-20 flex-wrap items-center justify-between gap-2 py-3">
          <Brand onClick={closeNavigation} />
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <LanguageToggle />
            <div className="hidden lg:block">
              <Button variant="header" to={membershipLink.to}>
                {t(membershipLink.label)}
              </Button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              aria-label={t(open ? 'closeNavigation' : 'openNavigation')}
              aria-expanded={open}
              aria-controls="primary-navigation"
              onClick={() => setOpen(!open)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chapter-green/20 text-chapter-green hover:bg-chapter-green/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chapter-green lg:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
        <nav
          id="primary-navigation"
          aria-label={t('primaryNavigation')}
          className={`${open ? 'block' : 'hidden'} border-t border-chapter-green/10 pb-4 lg:block lg:border-0 lg:pb-3`}
        >
          <NavigationLinks
            items={primaryNavigation}
            activeTo={activeTo}
            onNavigate={closeNavigation}
          />
          <Button
            variant="header"
            to={membershipLink.to}
            onClick={closeNavigation}
            className="mt-4 w-full lg:hidden"
          >
            {t(membershipLink.label)}
          </Button>
        </nav>
      </Container>
    </header>
  )
}
