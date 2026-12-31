import type { ResponseDTO } from '@/components/dto/response_dto'

export type DeletionRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | string

export interface AgentDeletionRequest {
  id: string
  agentId?: string
  userId?: string
  reason?: string | null
  status: DeletionRequestStatus
  adminNotes?: string | null
  rejectionReason?: string | null
  reviewedAt?: string | null
  reviewedBy?: string | null
  createdAt?: string
  updatedAt?: string
  agent?: {
    id?: string
    firstName?: string
    lastName?: string
    email?: string
    phoneNumber?: string
    isActive?: boolean
    isKycVerified?: boolean
  }
  user?: {
    id?: string
    firstName?: string
    lastName?: string
    email?: string
    phoneNumber?: string
    isActive?: boolean
    isKycVerified?: boolean
  }
}

export interface AdminAgentAccount extends Record<string, unknown> {
  id: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  isActive: boolean
  isKycVerified?: boolean
  roles?: string[]
  createdAt?: string
  updatedAt?: string
  companyName?: string
  profileName?: string
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export function extractPaginatedItems<T>(
  payload: unknown,
  fallbackPage = 1,
  fallbackLimit = 10,
): PaginatedResult<T> {
  if (!payload) {
    return { items: [], total: 0, page: fallbackPage, limit: fallbackLimit }
  }

  if (Array.isArray(payload)) {
    return {
      items: payload as T[],
      total: payload.length,
      page: fallbackPage,
      limit: fallbackLimit,
    }
  }

  const record = payload as Record<string, unknown>
  const nestedData =
    record.data && typeof record.data === 'object' && !Array.isArray(record.data)
      ? (record.data as Record<string, unknown>)
      : null

  const items = Array.isArray(record.data)
    ? (record.data as T[])
    : Array.isArray(record.items)
      ? (record.items as T[])
      : Array.isArray(record.requests)
        ? (record.requests as T[])
        : Array.isArray(record.agents)
          ? (record.agents as T[])
          : nestedData && Array.isArray(nestedData.data)
            ? (nestedData.data as T[])
            : nestedData && Array.isArray(nestedData.items)
              ? (nestedData.items as T[])
              : []

  const totalRaw = record.total ?? nestedData?.total ?? items.length
  const pageRaw = record.page ?? nestedData?.page ?? fallbackPage
  const limitRaw = record.limit ?? nestedData?.limit ?? fallbackLimit

  return {
    items,
    total: typeof totalRaw === 'number' ? totalRaw : Number(totalRaw) || items.length,
    page: typeof pageRaw === 'number' ? pageRaw : Number(pageRaw) || fallbackPage,
    limit: typeof limitRaw === 'number' ? limitRaw : Number(limitRaw) || fallbackLimit,
  }
}

export function getApiErrorMessage(response: ResponseDTO<any> | undefined, fallback: string): string {
  const status = Number(response?.status)
  const serverMessage = response?.message?.trim()

  if (status === 401) return serverMessage || 'Your session has expired. Please sign in again.'
  if (status === 403) return serverMessage || 'You do not have permission to perform this action.'
  if (status === 404) return serverMessage || 'Requested record was not found.'
  if (status === 409) return serverMessage || 'A pending request or conflicting state already exists.'

  return serverMessage || fallback
}
