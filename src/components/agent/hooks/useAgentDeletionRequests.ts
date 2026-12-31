'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { appEndpoints } from '@/services/endpoints'
import { getMethod, postMethod } from '@/services/service'
import type { ResponseDTO } from '@/components/dto/response_dto'
import {
  type AgentDeletionRequest,
  extractPaginatedItems,
  getApiErrorMessage,
} from '@/types/agentAccount'

export function useAgentDeletionRequests(enabled = true) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSubmittingRef = useRef(false)

  const fetcher = async (url: string) => {
    const response = await getMethod(url)
    return response
  }

  const { data, error, isLoading, mutate } = useSWR<ResponseDTO>(
    enabled ? appEndpoints.getAgentDeletionRequests : null,
    fetcher,
  )

  const requests = useMemo(() => {
    if (!data || data.error) return [] as AgentDeletionRequest[]
    const parsed = extractPaginatedItems<AgentDeletionRequest>(data.data)
    return parsed.items
  }, [data])

  const hasPendingRequest = useMemo(
    () => requests.some(req => String(req?.status).toUpperCase() === 'PENDING'),
    [requests],
  )

  const apiError = useMemo(() => {
    if (error) return 'Failed to load deletion request history.'
    if (data?.error) return getApiErrorMessage(data, 'Failed to load deletion request history.')
    return null
  }, [data, error])

  const submitDeletionRequest = useCallback(
    async (reason: string): Promise<boolean> => {
      if (isSubmittingRef.current || isSubmitting) return false
      if (hasPendingRequest) {
        toast.error('You already have a pending account deletion request.')
        return false
      }

      try {
        isSubmittingRef.current = true
        setIsSubmitting(true)
        const payload = reason.trim() ? { reason: reason.trim() } : {}
        const response = await postMethod(appEndpoints.submitAgentDeletionRequest, payload)

        if (response.error) {
          toast.error(getApiErrorMessage(response, 'Failed to submit deletion request.'))
          await mutate()
          return false
        }

        toast.success('Account deletion request submitted.')
        await mutate()
        return true
      } catch (err) {
        console.error('Failed to submit account deletion request:', err)
        toast.error('Unable to submit account deletion request right now.')
        return false
      } finally {
        isSubmittingRef.current = false
        setIsSubmitting(false)
      }
    },
    [hasPendingRequest, isSubmitting, mutate],
  )

  return {
    requests,
    hasPendingRequest,
    isLoading,
    isSubmitting,
    error: apiError,
    submitDeletionRequest,
    refetch: mutate,
  }
}
