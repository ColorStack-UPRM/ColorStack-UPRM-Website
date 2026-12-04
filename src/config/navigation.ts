import type { TranslationKey } from '../i18n/es'

export type NavigationItem = {
  to: string
  label: TranslationKey
}

type HomeSection = {
  id: string
  label: TranslationKey
  available: boolean
}

export const homeSections = [
  { id: 'about', label: 'about', available: true },
  { id: 'what-we-do', label: 'whatWeDo', available: true },
  { id: 'initiatives', label: 'initiatives', available: true },
  { id: 'past-projects', label: 'pastProjects', available: true },
  { id: 'events', label: 'events', available: true },
] satisfies HomeSection[]

export function homeSectionHref(id: string) {
  const section = homeSections.find((item) => item.id === id)
  return section?.available ? `/#${section.id}` : undefined
}

export const primaryNavigation = [
  { to: '/', label: 'home' },
  ...homeSections
    .filter((section) => section.available)
    .map(({ id, label }) => ({ to: `/#${id}`, label })),
  { to: '/sponsors', label: 'sponsors' },
] satisfies NavigationItem[]

export const membershipLink = {
  to: '/become-a-member',
  label: 'membership',
} satisfies NavigationItem