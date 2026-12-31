'use client'

import { useLandingPageData } from '@/app/(buyer)/(site)/(hooks)/useLandingPageDataHook'

type MetricConfig = {
  key: 'totalDistricts' | 'totalAgents' | 'verifiedProperties'
  label: string
  detail: string
}

const METRICS: MetricConfig[] = [
  { key: 'totalDistricts', label: 'Districts Covered', detail: 'Across Tamil Nadu' },
  { key: 'totalAgents', label: 'Active Agents', detail: 'Verified partners' },
  { key: 'verifiedProperties', label: 'Verified Properties', detail: 'Approved listings' },
]

export default function ContactMetrics() {
  const { response, allStats, isLoading, error } = useLandingPageData({
    ads_limit: 1,
    properties_limit: 1,
    reviews_limit: 1,
    districts_limit: 1,
    enabled: true,
  })

  const hasApiError = Boolean(error || response?.error)

  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-3">
      {METRICS.map(metric => {
        const rawValue = allStats?.[metric.key]
        const hasNumericValue = !hasApiError && typeof rawValue === 'number' && Number.isFinite(rawValue)

        return (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-center backdrop-blur-lg"
          >
            {isLoading ? (
              <div
                aria-label={`Loading ${metric.label}`}
                className="mx-auto my-1 h-8 w-16 animate-pulse rounded-lg bg-white/15"
              />
            ) : (
              <p className="whitespace-pre-line text-3xl font-semibold text-white">
                {hasNumericValue ? rawValue.toLocaleString() : '—'}
              </p>
            )}
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">{metric.label}</p>
            <p className="mt-2 text-xs text-stone-200">{metric.detail}</p>
          </div>
        )
      })}
    </div>
  )
}
