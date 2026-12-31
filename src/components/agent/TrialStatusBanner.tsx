'use client'

import { Calendar, Clock, Lock, Sparkles } from 'lucide-react'
import type { AgentTrialStatusData } from '@/hooks/CustomHooks/useAgentTrialStatus'

function formatTrialDate(value?: string | null): string {
  if (!value) return 'N/A'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'N/A'
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function TrialStatusBanner({
  trialData,
  isLoading = false,
}: {
  trialData: AgentTrialStatusData | null
  isLoading?: boolean
}) {
  if (isLoading && !trialData) {
    return (
      <div className="h-20 animate-pulse rounded-2xl border border-yellow-200 bg-white/80 p-4" />
    )
  }

  if (!trialData) {
    return null
  }

  const normalizedStatus = (trialData.trial_status || '').trim().toUpperCase()
  const isExpired = normalizedStatus === 'EXPIRED'
  const isActive = normalizedStatus === 'ACTIVE'
  const days = trialData.remaining_trial_days

  const headline = isExpired
    ? 'Your free trial has expired.'
    : isActive && typeof days === 'number'
      ? `Your free trial ends in ${days} ${days === 1 ? 'day' : 'days'}.`
      : `Free Trial Status: ${trialData.trial_status}`

  return (
    <section
      aria-label="Free Trial Status"
      className={`rounded-2xl border p-4 shadow-sm sm:p-5 ${
        isExpired
          ? 'border-red-200 bg-gradient-to-r from-red-50/80 via-white to-yellow-50/40'
          : 'border-yellow-200 bg-gradient-to-r from-yellow-50 via-white to-yellow-50/40'
      }`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              isExpired
                ? 'border-red-200 bg-red-100 text-red-700'
                : 'border-yellow-300 bg-yellow-100 text-[#2a1407]'
            }`}
          >
            {isExpired ? <Lock size={18} /> : <Sparkles size={18} />}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                15-Day Free Trial
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                  isExpired
                    ? 'border-red-200 bg-red-100 text-red-700'
                    : 'border-yellow-300 bg-yellow-100 text-[#2a1407]'
                }`}
              >
                {trialData.trial_status}
              </span>
            </div>

            <p className="mt-1 text-sm font-bold text-[#2a1407] sm:text-base">{headline}</p>
            {isExpired && (
              <p className="mt-0.5 text-xs text-red-700">
                Selected premium features are blurred and locked. Non-restricted features remain accessible.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:shrink-0">
          <div className="rounded-xl border border-yellow-200/80 bg-white px-3.5 py-2.5">
            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              <Calendar size={12} className="text-yellow-700" />
              Trial Start
            </p>
            <p className="mt-0.5 text-xs font-bold text-[#2a1407]">
              {formatTrialDate(trialData.trial_started_at)}
            </p>
          </div>

          <div className="rounded-xl border border-yellow-200/80 bg-white px-3.5 py-2.5">
            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              <Calendar size={12} className="text-yellow-700" />
              Trial Expiry
            </p>
            <p className="mt-0.5 text-xs font-bold text-[#2a1407]">
              {formatTrialDate(trialData.trial_expires_at)}
            </p>
          </div>

          <div className="rounded-xl border border-yellow-200/80 bg-white px-3.5 py-2.5">
            <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              <Clock size={12} className="text-yellow-700" />
              Remaining
            </p>
            <p className={`mt-0.5 text-xs font-bold ${isExpired ? 'text-red-700' : 'text-[#2a1407]'}`}>
              {typeof days === 'number' ? `${days} ${days === 1 ? 'day' : 'days'}` : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
