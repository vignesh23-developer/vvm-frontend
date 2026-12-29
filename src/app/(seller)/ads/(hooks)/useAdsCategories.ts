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
const limit = 0

// Verified backend-supported ad categories used as fallback when local DB has no seeded categories.
const DEFAULT_ADS_CATEGORIES: AdsCategoryDto[] = [
  {
    id: '75cb21a1-2b2d-4d15-a587-ccc484d72e11',
    name: 'House / Home for Sale',
    description: '',
    isActive: true,
    sortOrder: 1,
    createdAt: '2025-12-17T12:22:11.397Z',
    updatedAt: '2025-12-17T12:23:55.828Z',
  },
  {
    id: '66a10b83-685d-4d83-a434-cfe3331feaa0',
    name: 'Paints',
    description: 'Paints for residential properties',
    isActive: true,
    sortOrder: 1,
    createdAt: '2026-12-26T09:43:56.201Z',
    updatedAt: '2026-12-26T09:43:56.201Z',
  },
  {
    id: 'a8b14f34-53a4-4c4d-a181-1917a05cffeb',
    name: 'Apartment / Flat',
    description: '',
    isActive: true,
    sortOrder: 2,
    createdAt: '2025-12-17T12:23:46.423Z',
    updatedAt: '2025-12-17T12:23:46.423Z',
  },
  {
    id: '5daee0e7-e492-4f4f-9859-d4a97d3486cc',
    name: 'Residential Plot / Land',
    description: '',
    isActive: true,
    sortOrder: 3,
    createdAt: '2025-12-17T12:24:10.191Z',
    updatedAt: '2025-12-17T12:24:10.191Z',
  },
  {
    id: '675259d7-581e-4207-a5ba-4cb36851f4f3',
    name: 'DTCP / CMDA Approved Plots',
    description: '',
    isActive: true,
    sortOrder: 4,
    createdAt: '2025-12-17T12:24:25.632Z',
    updatedAt: '2025-12-17T12:24:25.632Z',
  },
  {
    id: 'a3c96021-dfbf-470a-9a3b-bbebf78f314a',
    name: 'Agricultural Land',
    description: '',
    isActive: true,
    sortOrder: 5,
    createdAt: '2025-12-17T12:24:39.513Z',
    updatedAt: '2025-12-17T12:24:39.513Z',
  },
  {
    id: 'cace4b9e-1945-4f9c-a290-cae0bed93e2f',
    name: 'Commercial Property',
    description: '',
    isActive: true,
    sortOrder: 6,
    createdAt: '2025-12-17T12:24:50.000Z',
    updatedAt: '2025-12-17T12:24:50.000Z',
  },
  {
    id: '06399643-c980-4f46-8f7a-b31d2ee9cc23',
    name: 'Farm Land / Farm House Land',
    description: '',
    isActive: true,
    sortOrder: 7,
    createdAt: '2025-12-17T12:25:00.000Z',
    updatedAt: '2025-12-17T12:25:00.000Z',
  },
]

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

  const apiCategories: AdsCategoryDto[] | undefined = Array.isArray(data?.data)
    ? data.data
    : data?.data?.data

  const categories: AdsCategoryDto[] =
    apiCategories && apiCategories.length > 0
      ? apiCategories
      : data && !data.error
        ? DEFAULT_ADS_CATEGORIES
        : (apiCategories ?? [])

  return {
    categories,
    error,
    isLoading,
    mutate,
  }
}
