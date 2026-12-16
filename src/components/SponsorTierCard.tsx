import type { SponsorTier } from '../config/sponsors'
import { useTranslation } from '../i18n/useTranslation'

type SponsorTierCardProps = {
  tier: SponsorTier
  index: number
}

const cardStyles = {
  default: {
    card: 'border-chapter-dark bg-chapter-white text-chapter-dark hover:border-forest',
    meta: 'text-sage-800',
    amount: 'text-forest',
    marker: 'marker:text-forest',
    summary: 'hover:text-forest focus-visible:outline-forest',
  },
  featured: {
    card: 'border-forest-deep bg-forest-deep text-chapter-white hover:border-highlight',
    meta: 'text-sage-200',
    amount: 'text-highlight',
    marker: 'marker:text-highlight',
    summary: 'hover:text-highlight focus-visible:outline-chapter-white',
  },
}

export default function SponsorTierCard({ tier, index }: SponsorTierCardProps) {
  const { t } = useTranslation()
  const styles = tier.featured ? cardStyles.featured : cardStyles.default
  const headingId = `sponsor-tier-${tier.id}`

  return (
    <li
      aria-labelledby={headingId}
      className={`min-w-0 rounded-3xl border p-6 transition-[translate,box-shadow,border-color] duration-200 ease-out focus-within:shadow-[0_12px_28px_-16px_rgb(6_19_14/0.3)] hover:-translate-y-1.5 hover:shadow-[0_20px_36px_-20px_rgb(6_19_14/0.38)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${styles.card}`}
    >
      <p className={`font-stackworks text-xs tracking-[0.08em] ${styles.meta}`}>
        {t('sponsorsLevel')} {String(index + 1).padStart(2, '0')}
      </p>
      <h3
        id={headingId}
        className="mt-3 text-xl leading-tight font-extrabold uppercase wrap-anywhere"
      >
        {tier.name}
      </h3>
      <p className={`mt-3 font-stackworks font-bold ${styles.amount}`}>
        {tier.amount}
      </p>

      <details className="group mt-5">
        <summary
          className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden ${styles.summary}`}
        >
          {t('sponsorsAllBenefits')}
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rotate-45 border-r-2 border-b-2 border-current transition-transform duration-200 group-open:rotate-[225deg] motion-reduce:transition-none"
          />
        </summary>
        <ul
          className={`list-disc space-y-3 pt-1 pl-5 text-sm ${styles.marker}`}
        >
          {tier.benefits.map(({ label, detail }) => (
            <li key={label}>
              {t(label)}
              {detail && (
                <>
                  : <strong className="font-semibold">{t(detail)}</strong>
                </>
              )}
            </li>
          ))}
        </ul>
      </details>
    </li>
  )
}
