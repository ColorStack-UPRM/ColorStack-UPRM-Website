import Button from '../components/Button'
import Container from '../components/Container'
import Heading from '../components/Heading'
import { homeSectionHref } from '../config/navigation'
import { useTranslation } from '../i18n/useTranslation'

export default function PastProjects() {
  const { t } = useTranslation()
  const initiativesHref = homeSectionHref('initiatives')

  return (
    <section
      aria-labelledby="past-projects"
      className="bg-surface py-16 md:py-24"
    >
      <Container>
        <p className="mb-3 flex items-center gap-3 font-stackworks text-xs tracking-[0.15em] text-sage-700 uppercase">
          <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-accent" />
          {t('pastProjectsLabel')}
        </p>
        <Heading
          level={2}
          variant="section"
          id="past-projects"
          tabIndex={-1}
          className="max-w-[16ch] min-w-0 wrap-break-word"
        >
          {t('pastProjectsHeadline')}
        </Heading>

        {/* Coming-soon state. Replace this block with the project list once
            the chapter has completed projects to show. */}
        <div className="mt-12 border-y border-line py-12 lg:mt-16 lg:py-16">
          <Heading
            level={3}
            variant="subsection"
            className="min-w-0 wrap-break-word"
          >
            {t('pastProjectsComingSoon')}
          </Heading>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-sage-800 lg:text-lg">
            {t('pastProjectsIntro')}
          </p>
        </div>

        {initiativesHref && (
          <div className="mt-8 text-chapter-dark lg:mt-10">
            <Button
              variant="outline"
              to={initiativesHref}
              className="w-full gap-3 sm:w-auto"
            >
              {t('pastProjectsCta')}
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        )}
      </Container>
    </section>
  )
}