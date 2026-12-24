import Button from '../components/Button'
import Container from '../components/Container'
import Heading from '../components/Heading'
import SponsorTierCard from '../components/SponsorTierCard'
import { sponsors, sponsorshipLinks, sponsorTiers } from '../config/sponsors'
import usePageMeta from '../hooks/usePageMeta'
import { useTranslation } from '../i18n/useTranslation'

export default function Sponsors() {
  const { t } = useTranslation()
  usePageMeta({ title: 'sponsors', description: 'sponsorsIntro' })
  const { email, proposal } = sponsorshipLinks
  const hasActions = Boolean(email || proposal)

  return (
    <div className="bg-surface">
      <section
        aria-labelledby="sponsors-title"
        className="bg-chapter-dark text-chapter-white"
      >
        <Container className="grid gap-8 py-16 md:py-24 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:gap-16">
          <div>
            <p className="flex items-center gap-3 font-stackworks text-xs tracking-[0.12em] text-chapter-white/75 uppercase">
              <span
                aria-hidden="true"
                className="h-0.5 w-8 shrink-0 bg-accent"
              />
              {t('sponsorsLabel')}
            </p>
            <Heading
              level={1}
              variant="section"
              id="sponsors-title"
              className="mt-6 max-w-[13ch] text-[clamp(40px,5.5vw,76px)]! tracking-[-0.035em] text-chapter-white! wrap-anywhere"
            >
              {t('sponsorsTitleLead')} <br />
              <span className="text-highlight">{t('sponsorsTitleAccent')}</span>
            </Heading>
          </div>
          <p className="max-w-[60ch] text-base leading-[1.75] text-chapter-white/80 lg:text-lg">
            {t('sponsorsIntro')}
          </p>
        </Container>
      </section>

      <Container className="pt-12 pb-16 md:pt-16 md:pb-24">
        <section aria-labelledby="sponsor-tiers">
          <Heading
            level={2}
            id="sponsor-tiers"
            className="border-b border-line pb-6 font-extrabold tracking-tight uppercase"
          >
            {t('sponsorsTiers')}
          </Heading>
          <ul className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsorTiers.map((tier, index) => (
              <SponsorTierCard key={tier.id} tier={tier} index={index} />
            ))}
          </ul>
        </section>

        {sponsors.length > 0 && (
          <section aria-labelledby="current-sponsors" className="mt-16">
            <Heading
              level={2}
              id="current-sponsors"
              className="font-extrabold tracking-tight uppercase"
            >
              {t('sponsorsCurrent')}
            </Heading>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {sponsors.map((sponsor) => {
                const logo = (
                  <img
                    src={sponsor.logo}
                    width={sponsor.width}
                    height={sponsor.height}
                    alt={sponsor.name}
                    loading="lazy"
                    className="h-16 w-full object-contain"
                  />
                )

                return (
                  <li
                    key={sponsor.id}
                    className="grid min-h-28 place-items-center rounded-2xl border border-line bg-chapter-white p-6"
                  >
                    {sponsor.website ? (
                      <a
                        href={sponsor.website}
                        className="w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                      >
                        {logo}
                      </a>
                    ) : (
                      logo
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <section
          aria-labelledby="sponsor-package"
          className="mt-12 grid gap-6 rounded-3xl bg-chapter-dark p-6 text-chapter-white sm:p-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center"
        >
          <div>
            <Heading
              level={2}
              id="sponsor-package"
              className="font-extrabold tracking-tight text-chapter-white! uppercase"
            >
              {t('sponsorsPackageTitle')}
            </Heading>
            <p className="mt-4 max-w-[60ch] text-sage-200">
              {t('sponsorsPackageBody')}
            </p>
          </div>

          {hasActions && (
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              {proposal && (
                <Button
                  href={proposal}
                  className="focus-visible:outline-chapter-white!"
                >
                  {t('sponsorsDownloadProposal')}
                </Button>
              )}
              {email && (
                <Button variant="outline" href={`mailto:${email}`}>
                  {t('sponsorsContact')}
                </Button>
              )}
            </div>
          )}
        </section>
      </Container>
    </div>
  )
}
