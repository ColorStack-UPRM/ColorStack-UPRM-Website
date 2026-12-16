import { useTranslation } from '../i18n/useTranslation'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import ScrollToAnchor from './ScrollToAnchor'
import Footer from './Footer'
import { membershipLink, primaryNavigation } from '../config/navigation'
import Container from './Container'

const fullBleedPaths = new Set([
  '/',
  membershipLink.to,
  '/directiva',
  '/sponsors',
])

export default function Layout() {
  const { t } = useTranslation()
  const location = useLocation()
  const pathname = location.pathname.replace(/\/+$/, '').toLowerCase() || '/'
  const titleKey =
    pathname === '/directiva'
      ? 'boardPageTitle'
      : ([...primaryNavigation, membershipLink].find(
          ({ to }) => to === pathname,
        )?.label ?? 'notFound')

  return (
    <div className="flex min-h-dvh flex-col bg-chapter-white text-ink">
      <title>{`${t(titleKey)} | ColorStack UPRM`}</title>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-chapter-white focus:p-4"
      >
        {t('skipContent')}
      </a>

      <ScrollToAnchor />
      <Navbar key={location.key} />

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
        {fullBleedPaths.has(pathname) ? (
          <Outlet />
        ) : (
          <Container className="py-12">
            <Outlet />
          </Container>
        )}
      </main>

      <Footer />
    </div>
  )
}
