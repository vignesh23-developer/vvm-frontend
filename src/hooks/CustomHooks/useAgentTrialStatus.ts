'use client'

import { useCallback, useMemo } from 'react'
import useSWR from 'swr'
import { appEndpoints } from '@/services/endpoints'
import { getMethod } from '@/services/service'
import type { ResponseDTO } from '@/components/dto/response_dto'

export interface AgentTrialStatusData {
  trial_status: string
  trial_started_at: string | null
  trial_expires_at: string | null
  remaining_trial_days: number | null
  available_features: string[]
  restricted_features: string[]
}

function normalizeFeatureKey(key: string): string {
  return key.trim().toLowerCase().replace(/[\s-]+/g, '_')
}

function extractTrialPayload(raw: unknown): AgentTrialStatusData | null {
  if (!raw || typeof raw !== 'object') return null

  const record = raw as Record<string, unknown>
  const source =
    record.trial && typeof record.trial === 'object'
      ? (record.trial as Record<string, unknown>)
      : record.data && typeof record.data === 'object' && !Array.isArray(record.data)
        ? (record.data as Record<string, unknown>)
        : record

  if (typeof source.trial_status !== 'string') {
    return null
  }

  return {
    trial_status: source.trial_status,
    trial_started_at:
      typeof source.trial_started_at === 'string' ? source.trial_started_at : null,
    trial_expires_at:
      typeof source.trial_expires_at === 'string' ? source.trial_expires_at : null,
    remaining_trial_days:
      typeof source.remaining_trial_days === 'number'
        ? source.remaining_trial_days
        : source.remaining_trial_days != null && !Number.isNaN(Number(source.remaining_trial_days))
          ? Number(source.remaining_trial_days)
          : null,
    available_features: Array.isArray(source.available_features)
      ? source.available_features.map(String)
      : [],
    restricted_features: Array.isArray(source.restricted_features)
      ? source.restricted_features.map(String)
      : [],
  }
}

export function useAgentTrialStatus(enabled = true, fallbackPayload?: unknown) {
  const fetcher = async (url: string) => {
    const response = await getMethod(url)
    return response
  }

  const { data, error, isLoading, mutate } = useSWR<ResponseDTO>(
    enabled ? appEndpoints.getAgentTrialStatus : null,
    fetcher,
  )

  const trialData = useMemo(() => {
    if (data && !data.error) {
      const parsed = extractTrialPayload(data.data)
      if (parsed) return parsed
    }
    return extractTrialPayload(fallbackPayload)
  }, [data, fallbackPayload])

  const normalizedStatus = (trialData?.trial_status ?? '').trim().toUpperCase()
  const isTrialActive = normalizedStatus === 'ACTIVE'
  const isTrialExpired = normalizedStatus === 'EXPIRED'

  const restrictedSet = useMemo(() => {
    const set = new Set<string>()
    for (const f of trialData?.restricted_features ?? []) {
      set.add(normalizeFeatureKey(f))
    }
    return set
  }, [trialData?.restricted_features])

  const availableSet = useMemo(() => {
    const set = new Set<string>()
    for (const f of trialData?.available_features ?? []) {
      set.add(normalizeFeatureKey(f))
    }
    return set
  }, [trialData?.available_features])

  const isFeatureRestricted = useCallback(
    (candidateKeys: string | string[]): boolean => {
      if (!isTrialExpired) return false
      const keys = (Array.isArray(candidateKeys) ? candidateKeys : [candidateKeys]).map(
        normalizeFeatureKey,
      )

      if (keys.some(k => availableSet.has(k))) {
        return false
      }

      return keys.some(k => restrictedSet.has(k))
    },
    [availableSet, isTrialExpired, restrictedSet],
  )

  return {
    trialData,
    isTrialActive,
    isTrialExpired,
    isLoading,
    error: error || (data?.error ? data.message : null),
    isFeatureRestricted,
    refetchTrial: mutate,
  }
}
