'use client'

import {
  ReactNode,
  useState,
  useMemo,
  useEffect,
  createContext,
  useContext,
} from 'react'
import { NextIntlClientProvider } from 'next-intl'
import en from '../../../messages/en.json'
import ta from '../../../messages/ta.json'

const messagesMap: Record<string, any> = { en, ta }

type TranslationContextType = {
  locale: 'ta' | 'en'
  setLocale: (locale: 'ta' | 'en') => void
}

const TranslationContext = createContext<TranslationContextType | undefined>(
  undefined,
)

export const useTranslationContext = () => {
  const ctx = useContext(TranslationContext)
  if (!ctx)
    throw new Error(
      'useTranslationContext must be used within TranslationProvider',
    )
  return ctx
}

const normalizeLocale = (value: unknown): 'ta' | 'en' =>
  value === 'ta' ? 'ta' : 'en'

export default function TranslationProvider({
  children,
  initialLocale = 'en',
}: {
  children: ReactNode
  initialLocale?: 'ta' | 'en'
}) {
  const [locale, setLocaleState] = useState<'ta' | 'en'>(normalizeLocale(initialLocale))
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    const savedRaw = localStorage.getItem('locale')
    const resolved = savedRaw === 'ta' || savedRaw === 'en' ? savedRaw : normalizeLocale(initialLocale)
    setLocaleState(resolved)
    document.documentElement.lang = resolved
    setIsClient(true)
  }, [initialLocale])

  const setLocale = (newLocale: 'ta' | 'en') => {
    const next = normalizeLocale(newLocale)
    setLocaleState(next)
    localStorage.setItem('locale', next)
    document.cookie = `locale=${next}; path=/; max-age=31536000; SameSite=Lax`
    document.documentElement.lang = next
  }

  const value = useMemo(() => ({ locale, setLocale }), [locale])

  if (!isClient) {
    // 🧩 Avoid rendering mismatched content
    return null
  }

  return (
    <TranslationContext.Provider value={value}>
      <NextIntlClientProvider
        locale={locale}
        timeZone="Asia/Kolkata"
        messages={messagesMap[locale]}
      >
        {children}
      </NextIntlClientProvider>
    </TranslationContext.Provider>
  )
}
