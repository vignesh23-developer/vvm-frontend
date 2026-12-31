'use client'

import { useCallback, useMemo, useState } from 'react'
import useSWR, { mutate as globalMutate } from 'swr'
import toast from 'react-hot-toast'
import { appEndpoints } from '@/services/endpoints'
import { getMethod, patchMethod } from '@/services/service'
import type { ResponseDTO } from '@/components/dto/response_dto'
import {
  type AgentDeletionRequest,
  extractPaginatedItems,
  getApiErrorMessage,
} from '@/types/agentAccount'

export interface UseAdminDeletionRequestsOptions {
  page?: number
  limit?: number
  status?: 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'
  enabled?: boolean
}

export function useAdminDeletionRequests({
  page = 1,
  limit = 10,
  status = 'ALL',
  enabled = true,
}: UseAdminDeletionRequestsOptions = {}) {
  const [processingId, setProcessingId] = useState<string | null>(null)

  const swrKey = useMemo(() => {
    if (!enabled) return null
    const params = new URLSearchParams()
    params.set('page', String(page))
    params.set('limit', String(limit))
    if (status !== 'ALL') params.set('status', status)
    return `${appEndpoints.getAdminAgentDeletionRequests}?${params.toString()}`
  }, [enabled, limit, page, status])

  const fetcher = async (url: string) => {
    const response = await getMethod(url)
    return response
  }

  const { data, error, isLoading, mutate } = useSWR<ResponseDTO>(swrKey, fetcher)

  const parsed = useMemo(() => {
    if (!data || data.error) {
      return { items: [] as AgentDeletionRequest[], total: 0 }
    }
    return extractPaginatedItems<AgentDeletionRequest>(data.data, page, limit)
  }, [data, limit, page])

  const apiError = useMemo(() => {
    if (error) return 'Failed to load deletion requests.'
    if (data?.error) return getApiErrorMessage(data, 'Failed to load deletion requests.')
    return null
  }, [data, error])

  const approveRequest = useCallback(
    async (requestId: string, adminNotes?: string): Promise<boolean> => {
      if (!requestId || processingId) return false

      try {
        setProcessingId(requestId)
        const body = adminNotes?.trim() ? { adminNotes: adminNotes.trim() } : {}
        const response = await patchMethod(
          appEndpoints.approveAdminAgentDeletionRequest(requestId),
          body,
        )

        if (response.error) {
          toast.error(getApiErrorMessage(response, 'Failed to approve deletion request.'))
          return false
        }

        toast.success('Deletion request approved.')
        await mutate()
        await globalMutate(
          key => typeof key === 'string' && key.startsWith(appEndpoints.getAdminAgentDeletionRequests),
        )
        return true
      } catch (err) {
        console.error('Failed to approve deletion request:', err)
        toast.error('Unable to approve deletion request right now.')
        return false
      } finally {
        setProcessingId(null)
      }
    },
    [mutate, processingId],
  )

  const rejectRequest = useCallback(
    async (requestId: string, rejectionReason?: string): Promise<boolean> => {
      if (!requestId || processingId) return false

      try {
        setProcessingId(requestId)
        const trimmed = rejectionReason?.trim()
        const body = trimmed ? { reason: trimmed, rejectionReason: trimmed, adminNotes: trimmed } : {}
        const response = await patchMethod(
          appEndpoints.rejectAdminAgentDeletionRequest(requestId),
          body,
        )

        if (response.error) {
          toast.error(getApiErrorMessage(response, 'Failed to reject deletion request.'))
          return false
        }

        toast.success('Deletion request rejected.')
        await mutate()
        await globalMutate(
          key => typeof key === 'string' && key.startsWith(appEndpoints.getAdminAgentDeletionRequests),
        )
        return true
      } catch (err) {
        console.error('Failed to reject deletion request:', err)
        toast.error('Unable to reject deletion request right now.')
        return false
      } finally {
        setProcessingId(null)
      }
    },
    [mutate, processingId],
  )

  return {
    requests: parsed.items,
    total: parsed.total,
    isLoading,
    processingId,
    error: apiError,
    approveRequest,
    rejectRequest,
    mutateRequests: mutate,
  }
}
