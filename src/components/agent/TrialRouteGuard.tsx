'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, Lock } from 'lucide-react'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'
import { getUserRoles, hasRole, Roles } from '@/utils/roles/roles'
import { useAgentTrialStatus } from '@/hooks/CustomHooks/useAgentTrialStatus'
import CustomLoader from '@/components/ui/CustomComponent/Loader/CustomLoader'

interface TrialRouteGuardProps {
  featureKeys: string | string[]
  featureLabel?: string
  children: ReactNode
}

export default function TrialRouteGuard({
  featureKeys,
  featureLabel = 'This feature',
  children,
}: TrialRouteGuardProps) {
  const { user, loading: authLoading } = useAuth()
  const userRoles = getUserRoles(user)
  const isAdmin = hasRole(userRoles, [Roles.ADMIN])
  const isAgent = hasRole(userRoles, [Roles.AGENT]) && !isAdmin

  const { isLoading, isTrialExpired, isFeatureRestricted } = useAgentTrialStatus(isAgent)

  if (authLoading || (isAgent && isLoading)) {
    return <CustomLoader text="Checking access..." />
  }

  const locked = isAgent && isTrialExpired && isFeatureRestricted(featureKeys)

  if (!locked) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-[70vh] overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-yellow-50 p-4 sm:p-8">
      <div className="pointer-events-none select-none blur-[4px] opacity-40" aria-hidden="true">
        {children}
      </div>

      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[2px]">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Free trial expired"
          className="w-full max-w-md rounded-2xl border border-yellow-200 bg-white p-6 text-center shadow-2xl"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600">
            <Lock size={24} />
          </div>

          <h2 className="mt-4 text-xl font-extrabold text-[#2a1407]">{featureLabel} Locked</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Your 15-day free trial has expired. This feature is currently locked.
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2a1407] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#3e200c]"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
