import { useEffect } from 'react'
import type { TranslationKey } from '../i18n/es'
import { useTranslation } from '../i18n/useTranslation'

const siteName = 'ColorStack UPRM'
const locales = { es: 'es_PR', en: 'en_US' }

type PageMeta = {
  title?: TranslationKey
  description: TranslationKey
}

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content)
}

// index.html holds the defaults that link previews read without JavaScript.
export default function usePageMeta({ title, description }: PageMeta) {
  const { language, t } = useTranslation()

  useEffect(() => {
    const pageTitle = title ? `${t(title)} | ${siteName}` : siteName
    document.title = pageTitle
    setMeta('meta[name="description"]', t(description))
    setMeta('meta[property="og:title"]', pageTitle)
    setMeta('meta[property="og:description"]', t(description))
    setMeta('meta[property="og:locale"]', locales[language])
  }, [title, description, language, t])
}
