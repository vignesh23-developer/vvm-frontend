'use client'

import useSWR from 'swr'
import { appEndpoints } from '@/services/endpoints'
import { getMethod } from '@/services/service'
import { ResponseDTO } from '@/components/dto/response_dto'

export interface AdsCategoryDto {
  id: string
  name: string
  description: string
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

const page = 1
const limit = 100

function extractCategories(payload: unknown): AdsCategoryDto[] {
  if (!payload) return []
  if (Array.isArray(payload)) return payload as AdsCategoryDto[]

  const record = payload as Record<string, unknown>
  if (Array.isArray(record.data)) return record.data as AdsCategoryDto[]
  if (record.data && typeof record.data === 'object') {
    const nested = record.data as Record<string, unknown>
    if (Array.isArray(nested.data)) return nested.data as AdsCategoryDto[]
    if (Array.isArray(nested.items)) return nested.items as AdsCategoryDto[]
    if (Array.isArray(nested.categories)) return nested.categories as AdsCategoryDto[]
  }
  if (Array.isArray(record.items)) return record.items as AdsCategoryDto[]
  if (Array.isArray(record.categories)) return record.categories as AdsCategoryDto[]

  return []
}

// Custom hook for fetching ads categories
export function useAdsCategories() {
  const fetcher = async (url: string) => {
    const response = await getMethod(url)
    return response
  }
  const { data, error, isLoading, mutate } = useSWR<ResponseDTO>(
    appEndpoints.getAllAdsCategories + `?activeOnly=true&limit=${limit}&page=${page}`,
    fetcher,
  )

  return {
    categories: extractCategories(data?.data),
    error,
    isLoading,
    mutate,
  }
}
