import { useState, useEffect, useCallback } from 'react'
import { getMethod } from '@/services/service'
import { appEndpoints } from '@/services/endpoints'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'

export interface KYCStatusData {
  isVerified: boolean
  isKycVerified?: boolean
  localKycBypass?: boolean
  verifiedAt?: string | null
  aadhaarMasked?: string | null
  latestAttempt?: {
    id: string
    status: string
    createdAt: string
  }
}

export function isKycSatisfied(
  kycStatus?: Partial<KYCStatusData> | null,
  user?: Record<string, any> | null,
): boolean {
  return Boolean(
    kycStatus?.isVerified ||
      kycStatus?.isKycVerified ||
      kycStatus?.localKycBypass ||
      user?.isKycVerified ||
      user?.localKycBypass,
  )
}

/**
 * Custom hook to fetch KYC status
 * Returns the KYC status data, resolved verification state, loading state, error state, and refetch function
 */
export function useKycStatus() {
  const { user, setUser } = useAuth()
  const [kycStatus, setKycStatus] = useState<KYCStatusData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchKycStatus = useCallback(async (syncProfile = false) => {
    try {
      setLoading(true)
      setError(null)

      const response = await getMethod<KYCStatusData>(appEndpoints.getUserKycStatus)

      if (response.error) {
        setError(response.message || 'Failed to fetch KYC status')
        setKycStatus(null)
      } else {
        const nextStatus = response.data as KYCStatusData
        setKycStatus(nextStatus)

        if (syncProfile || (nextStatus?.localKycBypass && !user?.localKycBypass) || (nextStatus?.isVerified && !user?.isKycVerified)) {
          const profileRes = await getMethod<Record<string, any>>(appEndpoints.getUserProfile)
          if (!profileRes.error && profileRes.data && typeof profileRes.data === 'object') {
            await setUser({
              ...(user ?? {}),
              ...profileRes.data,
            })
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch KYC status:', err)
      setError('An error occurred while fetching KYC status')
      setKycStatus(null)
    } finally {
      setLoading(false)
    }
  }, [setUser, user])

  useEffect(() => {
    fetchKycStatus(false)
  }, [fetchKycStatus])

  const refetch = useCallback(() => {
    return fetchKycStatus(true)
  }, [fetchKycStatus])

  const isVerified = isKycSatisfied(kycStatus, user)

  return {
    kycStatus,
    isVerified,
    loading,
    error,
    refetch,
  }
}

