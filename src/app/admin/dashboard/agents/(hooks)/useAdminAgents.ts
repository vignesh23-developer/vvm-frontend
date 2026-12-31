'use client'

import { useCallback, useMemo, useState } from 'react'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { appEndpoints } from '@/services/endpoints'
import { getMethod, patchMethod } from '@/services/service'
import type { ResponseDTO } from '@/components/dto/response_dto'
import {
  type AdminAgentAccount,
  extractPaginatedItems,
  getApiErrorMessage,
} from '@/types/agentAccount'

export interface UseAdminAgentsOptions {
  page?: number
  limit?: number
  search?: string
  isActive?: 'all' | 'true' | 'false'
  enabled?: boolean
}

export function useAdminAgents({
  page = 1,
  limit = 10,
  search = '',
  isActive = 'all',
  enabled = true,
}: UseAdminAgentsOptions = {}) {
  const [processingId, setProcessingId] = useState<string | null>(null)

  const swrKey = useMemo(() => {
    if (!enabled) return null
    const params = new URLSearchParams()
    params.set('page', String(page))
    params.set('limit', String(limit))
    if (search.trim()) params.set('search', search.trim())
    if (isActive !== 'all') params.set('isActive', isActive)
    return `${appEndpoints.getAdminAgents}?${params.toString()}`
  }, [enabled, isActive, limit, page, search])

  const fetcher = async (url: string) => {
    const response = await getMethod(url)
    return response
  }

  const { data, error, isLoading, mutate } = useSWR<ResponseDTO>(swrKey, fetcher)

  const parsed = useMemo(() => {
    if (!data || data.error) {
      return { items: [] as AdminAgentAccount[], total: 0 }
    }
    return extractPaginatedItems<AdminAgentAccount>(data.data, page, limit)
  }, [data, limit, page])

  const apiError = useMemo(() => {
    if (error) return 'Failed to load agent accounts.'
    if (data?.error) return getApiErrorMessage(data, 'Failed to load agent accounts.')
    return null
  }, [data, error])

  const activateAgent = useCallback(
    async (agentId: string): Promise<boolean> => {
      if (!agentId || processingId) return false

      try {
        setProcessingId(agentId)
        const response = await patchMethod(appEndpoints.activateAdminAgent(agentId), {})

        if (response.error) {
          toast.error(getApiErrorMessage(response, 'Failed to activate agent account.'))
          return false
        }

        toast.success('Agent account activated successfully.')
        await mutate()
        return true
      } catch (err) {
        console.error('Failed to activate agent:', err)
        toast.error('Unable to activate agent right now.')
        return false
      } finally {
        setProcessingId(null)
      }
    },
    [mutate, processingId],
  )

  const deactivateAgent = useCallback(
    async (agentId: string): Promise<boolean> => {
      if (!agentId || processingId) return false

      try {
        setProcessingId(agentId)
        const response = await patchMethod(appEndpoints.deactivateAdminAgent(agentId), {})

        if (response.error) {
          toast.error(getApiErrorMessage(response, 'Failed to deactivate agent account.'))
          return false
        }

        toast.success('Agent account deactivated successfully.')
        await mutate()
        return true
      } catch (err) {
        console.error('Failed to deactivate agent:', err)
        toast.error('Unable to deactivate agent right now.')
        return false
      } finally {
        setProcessingId(null)
      }
    },
    [mutate, processingId],
  )

  return {
    agents: parsed.items,
    total: parsed.total,
    isLoading,
    processingId,
    error: apiError,
    activateAgent,
    deactivateAgent,
    mutateAgents: mutate,
  }
}
