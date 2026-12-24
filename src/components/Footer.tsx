import { useTranslation } from '../i18n/useTranslation'
import { Link } from 'react-router-dom'
import {
  colorStackNationalUrl,
  instagram,
  stackWorksGitHubUrl,
} from '../config/community'
import { membershipLink, primaryNavigation } from '../config/navigation'
import { sponsorshipLinks } from '../config/sponsors'
import type { TranslationKey } from '../i18n/es'
import FooterColumn from './FooterColumn'
import Container from './Container'

const communityLinks = [
  { label: 'footerInstagram', href: instagram.url },
  { label: 'footerStackWorks', href: stackWorksGitHubUrl },
  { label: 'colorStackNationalLabel', href: colorStackNationalUrl },
] satisfies { label: TranslationKey; href: string }[]

const linkClassName =
  'inline-block py-1 text-sm text-chapter-white/70 hover:text-chapter-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chapter-white'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="bg-chapter-dark text-chapter-white">
      <Container className="py-12 sm:py-16">
        <p
          aria-label="ColorStack UPRM"
          className="mb-12 text-[clamp(2rem,8.5vw,7rem)] leading-[0.95] font-extrabold tracking-tighter sm:mb-16"
        >
          <span className="text-chapter-green">COLOR</span>STACK
          <br />
          <span className="text-chapter-green">UPRM</span>
        </p>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <FooterColumn title={t('chapter')}>
            <p className="max-w-xs text-sm leading-7 text-chapter-white/70">
              {t('chapterDescription')}
            </p>
          </FooterColumn>

          <FooterColumn title={t('navigation')}>
            <nav aria-label={t('footerNavigation')}>
              <ul className="space-y-2">
                {[...primaryNavigation, membershipLink].map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className={linkClassName}>
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </FooterColumn>

          <FooterColumn title={t('community')}>
            <ul className="space-y-2">
              {communityLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={linkClassName}>
                    {t(label)}
                  </a>
                </li>
              ))}
              <li className="py-1 text-sm text-chapter-white/70">
                {t('footerStoreComingSoon')}
              </li>
            </ul>
          </FooterColumn>

          <FooterColumn title={t('companies')}>
            <ul className="space-y-2">
              <li>
                <Link to="/sponsors" className={linkClassName}>
                  {t('becomeSponsor')}
                </Link>
              </li>
              {sponsorshipLinks.proposal && (
                <li>
                  <a href={sponsorshipLinks.proposal} className={linkClassName}>
                    {t('footerSponsorshipPdf')}
                  </a>
                </li>
              )}
              {sponsorshipLinks.email && (
                <li>
                  <a
                    href={`mailto:${sponsorshipLinks.email}`}
                    className={linkClassName}
                  >
                    {sponsorshipLinks.email}
                  </a>
                </li>
              )}
            </ul>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-chapter-white/15 pt-6 font-stackworks text-[10px] font-medium tracking-widest text-chapter-white/60 uppercase sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ColorStack UPRM</p>
          <p>Mayagüez, Puerto Rico</p>
          <p>{t('builtBy')}</p>
        </div>
      </Container>
    </footer>
  )
}
