import type { TranslationKey } from '../i18n/es'

export type SponsorBenefit = {
  label: TranslationKey
  detail?: TranslationKey
}

export type SponsorTier = {
  id: string
  name: string
  amount: string
  featured?: boolean
  benefits: readonly SponsorBenefit[]
}

export type Sponsor = {
  id: string
  name: string
  logo: string
  width: number
  height: number
  website?: string
}

// Shared with the footer. Leave a value empty to hide its link.
export const sponsorshipLinks = {
  email: 'colorstack@uprm.edu',
  proposal: '/documents/colorstack-uprm-sponsorship-proposal-2026-2027.pdf',
}

// Source: 2026–2027 sponsorship proposal, page 6. Array order is display order.
export const sponsorTiers = [
  {
    id: 'bronze',
    name: 'Bronze',
    amount: '$500',
    benefits: [
      { label: 'sponsorBenefitResumeBook', detail: 'sponsorDetailAccess' },
      { label: 'sponsorBenefitWebsiteLogo' },
      { label: 'sponsorBenefitSocial', detail: 'sponsorDetailOneSpotlight' },
      { label: 'sponsorBenefitNewsletter', detail: 'sponsorDetailOneIssue' },
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    amount: '$1,000',
    benefits: [
      { label: 'sponsorBenefitImpactReport' },
      { label: 'sponsorBenefitResumeBook', detail: 'sponsorDetailAccess' },
      { label: 'sponsorBenefitInternships' },
      { label: 'sponsorBenefitKickoff' },
      { label: 'sponsorBenefitTable', detail: 'sponsorDetailOneEvent' },
      { label: 'sponsorBenefitJudge', detail: 'sponsorDetailOneEvent' },
      { label: 'sponsorBenefitWebsiteLogo' },
      { label: 'sponsorBenefitSocial', detail: 'sponsorDetailTwoPosts' },
      { label: 'sponsorBenefitNewsletter', detail: 'sponsorDetailThreeIssues' },
      { label: 'sponsorBenefitFlyers', detail: 'sponsorDetailCareerWeekPrep' },
      { label: 'sponsorBenefitPresentedBy', detail: 'sponsorDetailOneEvent' },
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    amount: '$2,000',
    benefits: [
      { label: 'sponsorBenefitImpactReport' },
      { label: 'sponsorBenefitResumeBook', detail: 'sponsorDetailAccess' },
      { label: 'sponsorBenefitInternships' },
      { label: 'sponsorBenefitKickoff' },
      { label: 'sponsorBenefitTable', detail: 'sponsorDetailThreeEvents' },
      { label: 'sponsorBenefitRecruiters', detail: 'sponsorDetailTwoSessions' },
      {
        label: 'sponsorBenefitMockInterviews',
        detail: 'sponsorDetailOneSession',
      },
      { label: 'sponsorBenefitNetworking', detail: 'sponsorDetailOnePerYear' },
      { label: 'sponsorBenefitJudge', detail: 'sponsorDetailTwoEvents' },
      { label: 'sponsorBenefitChallenge' },
      { label: 'sponsorBenefitWebsiteLogo' },
      { label: 'sponsorBenefitSocial', detail: 'sponsorDetailFourPosts' },
      { label: 'sponsorBenefitNewsletter', detail: 'sponsorDetailSixIssues' },
      { label: 'sponsorBenefitFlyers', detail: 'sponsorDetailAllEvents' },
      {
        label: 'sponsorBenefitPresentedBy',
        detail: 'sponsorDetailThreeEvents',
      },
      { label: 'sponsorBenefitBanner' },
      { label: 'sponsorBenefitShirt' },
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    amount: '$3,500',
    featured: true,
    benefits: [
      {
        label: 'sponsorBenefitImpactReport',
        detail: 'sponsorDetailReportCall',
      },
      { label: 'sponsorBenefitResumeBook', detail: 'sponsorDetailFirstLook' },
      { label: 'sponsorBenefitInternships' },
      { label: 'sponsorBenefitKickoff' },
      { label: 'sponsorBenefitTable', detail: 'sponsorDetailAllEvents' },
      { label: 'sponsorBenefitRecruiters', detail: 'sponsorDetailAllSessions' },
      {
        label: 'sponsorBenefitMockInterviews',
        detail: 'sponsorDetailFullSeries',
      },
      { label: 'sponsorBenefitNetworking', detail: 'sponsorDetailTwoPerYear' },
      { label: 'sponsorBenefitJudge', detail: 'sponsorDetailAllCompetitions' },
      {
        label: 'sponsorBenefitChallenge',
        detail: 'sponsorDetailTwoChallenges',
      },
      { label: 'sponsorBenefitGameJam' },
      { label: 'sponsorBenefitWebsiteLogo' },
      { label: 'sponsorBenefitSocial', detail: 'sponsorDetailMonthlyFeature' },
      { label: 'sponsorBenefitNewsletter', detail: 'sponsorDetailEveryIssue' },
      { label: 'sponsorBenefitFlyers', detail: 'sponsorDetailAllEventsTop' },
      { label: 'sponsorBenefitPresentedBy', detail: 'sponsorDetailFiveEvents' },
      { label: 'sponsorBenefitBanner' },
      { label: 'sponsorBenefitShirt' },
    ],
  },
] satisfies readonly SponsorTier[]

// Add a sponsor only after the company approves its logo. The section stays
// hidden while this list is empty.
export const sponsors: readonly Sponsor[] = []
