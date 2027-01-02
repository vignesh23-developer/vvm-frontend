
'use client'

import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import NextImage from 'next/image'
import { BadgeCheck } from 'lucide-react'
import { mockAgents, USE_MOCK_DATA } from './mockAgents'
import { appEndpoints } from '@/services/endpoints'
import { getMethod } from '@/services/service'
import Pagination from '@/components/ui/CustomComponent/Paginations/Pagination'
import useAgentCompanyProfile from '@/app/(buyer)/(site)/agents-list/(hooks)/useAgentCompanyProfile'

const HIDDEN_AGENT_NAMES = [
  'Vigneshwaran SK',
  'Revathy Loganathan',
  'Saravanan Ai Dev',
]

const normalizeAgentName = (value: unknown) =>
  typeof value === 'string'
    ? value.trim().replace(/\s+/g, ' ').toLowerCase()
    : ''

const isHiddenAgent = (agency: any) => {
  const possibleNames = [
    agency?.companyName,
    agency?.profileName,
    agency?.contact_name,
    agency?.name,
    `${agency?.user?.firstName || ''} ${agency?.user?.lastName || ''}`,
  ]

  return possibleNames.some(name =>
    HIDDEN_AGENT_NAMES.some(
      hiddenName =>
        normalizeAgentName(name) === normalizeAgentName(hiddenName),
    ),
  )
}
// Agent Card Skeleton
const AgentCardSkeleton = () => (
  <div className="flex h-full w-full animate-pulse flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    {/* Image Skeleton */}
    <div className="relative h-64 w-full bg-gray-200" />

    {/* Content Skeleton */}
    <div className="flex flex-1 flex-col space-y-4 p-5">
      <div className="space-y-2">
        <div className="h-6 w-3/4 rounded bg-gray-200" />
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-gray-200" />
          <div className="h-4 w-1/2 rounded bg-gray-200" />
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
        <div className="space-y-1">
          <div className="h-3 w-10 rounded bg-gray-200" />
          <div className="h-6 w-16 rounded bg-gray-200" />
        </div>

        <div className="flex items-end justify-end">
          <div className="h-8 w-24 rounded-lg bg-gray-200" />
        </div>
      </div>
    </div>
  </div>
)

const AgentListPage = () => {
  const t = useTranslations()
  const router = useRouter()

  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  const {
    agentCompanyProfileData,
    agentCompanyProfileFetchLoader,
  } = useAgentCompanyProfile()

  // Search debounce
  useEffect(() => {
    const handle = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)

    return () => clearTimeout(handle)
  }, [searchTerm])

  const trimmedSearch = debouncedSearchTerm.trim()
  const shouldUseBackendAutocomplete = trimmedSearch.length >= 3

  // Backend autocomplete
  const { data: autocompleteResponse } = useSWR(
    shouldUseBackendAutocomplete
      ? `${appEndpoints.publicSearchProperties}?q=${encodeURIComponent(trimmedSearch)}&limit=10`
      : null,
    (url: string) => getMethod<any[]>(url),
  )

  const backendSuggestions = useMemo(() => {
    const raw = autocompleteResponse?.data as any

    if (!Array.isArray(raw)) {
      return [] as string[]
    }

    return raw
      .map((item: any) => (typeof item === 'string' ? item : item?.value))
      .filter(
        (value: unknown): value is string =>
          typeof value === 'string' && value.trim().length > 0,
      )
      .slice(0, 10)
  }, [autocompleteResponse])

  // Search agents only - no filter functionality
  const searchedAgencies = useMemo(() => {
    const query = debouncedSearchTerm.trim().toLowerCase()

    const sourceData = (
      USE_MOCK_DATA ? mockAgents : agentCompanyProfileData || []
    ).filter((agency: any) => !isHiddenAgent(agency))

    if (query.length < 3) {
      return sourceData
    }

    return sourceData.filter((agency: any) => {
      return (
        agency.companyName?.toLowerCase().includes(query) ||
        agency.profileName?.toLowerCase().includes(query) ||
        agency.contact_name?.toLowerCase().includes(query) ||
        agency.city?.toLowerCase().includes(query) ||
        agency.district?.toLowerCase().includes(query) ||
        agency.state?.toLowerCase().includes(query)
      )
    })
  }, [agentCompanyProfileData, debouncedSearchTerm])

  // Pagination
  const totalNumber = searchedAgencies.length
  const totalPages = Math.max(1, Math.ceil(totalNumber / limit))

  const changePage = (nextPage: number) => {
    setPage(Math.max(1, Math.min(nextPage, totalPages)))
  }

  // Reset pagination when search changes
  useEffect(() => {
    setPage(1)
  }, [debouncedSearchTerm])

  const pagedAgencies = useMemo(() => {
    const start = (page - 1) * limit
    return searchedAgencies.slice(start, start + limit)
  }, [searchedAgencies, page, limit])

  // Autocomplete suggestions
  const searchSuggestions = useMemo(() => {
    const query = debouncedSearchTerm.trim().toLowerCase()

    if (query.length < 3) {
      return []
    }

    const suggestionsSet = new Set<string>()

    backendSuggestions.forEach(suggestion => {
      if (typeof suggestion === 'string' && suggestion.trim().length > 0) {
        suggestionsSet.add(suggestion)
      }
    })

      ; (agentCompanyProfileData || [])
        .filter((agency: any) => !isHiddenAgent(agency))
        .forEach((agency: any) => {
          const candidates = [
            agency.companyName,
            agency.profileName,
            agency.contact_name,
            agency.city,
            agency.district,
            agency.state,
          ]

          candidates.forEach(value => {
            if (typeof value === 'string') {
              const lower = value.toLowerCase()

              if (lower.includes(query)) {
                suggestionsSet.add(value)
              }
            }
          })
        })

    return Array.from(suggestionsSet).slice(0, 8)
  }, [debouncedSearchTerm, agentCompanyProfileData, backendSuggestions])

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.96,
      y: -10,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-[#FFF7EA] via-[#FFFDF8] to-[#F5F5F5]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Heading Section */}
      <div className="border-b border-yellow-100/70 bg-gradient-to-r from-[#FFF3D6] via-[#FFF9EB] to-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[#2a1407] sm:text-4xl lg:text-5xl">
                {t('AgentList.heading')}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                {t('AgentList.subheading')}
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full">
              <div className="flex flex-col items-stretch gap-4 rounded-2xl border border-yellow-100/50 bg-white p-2 shadow-lg md:flex-row md:items-center">
                <div className="relative flex-1">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-4.35-4.35M11 5a6 6 0 100 12 6 6 0 000-12z"
                      />
                    </svg>
                  </div>

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder={t('AgentList.search_placeholder')}
                    className="block w-full rounded-xl border-none bg-transparent py-3 pl-11 pr-12 text-gray-900 placeholder-gray-400 focus:ring-0 sm:text-base"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-gray-400 hover:text-gray-600"
                      aria-label="Clear search"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {/* Autocomplete Suggestions */}
              {trimmedSearch.length >= 3 && searchSuggestions.length > 0 && (
                <div className="relative z-20 mt-2 max-h-64 w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-100 bg-white shadow-xl">
                  {searchSuggestions.map(suggestion => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setSearchTerm(suggestion)}
                      className="flex w-full cursor-pointer items-center gap-2 border-b border-gray-50 px-5 py-3 text-left text-sm text-gray-700 last:border-0 hover:bg-yellow-50"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>

                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
        <div className="min-w-0">
          {/* Results Count */}
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              {totalNumber} {t('AgentList.results_found')}
            </span>
          </div>

          {/* Agent List */}
          {agentCompanyProfileFetchLoader ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: limit }).map((_, index) => (
                <motion.div
                  key={`agency-skeleton-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.5,
                  }}
                  className="h-full"
                >
                  <AgentCardSkeleton />
                </motion.div>
              ))}
            </div>
          ) : searchedAgencies.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white/80 py-16 text-center">
              <p className="text-lg font-semibold text-gray-700">
                {t('AgentList.no_results_title')}
              </p>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                {t('AgentList.no_results_desc')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pagedAgencies.map((agentProperty: any, index: number) => (
                <motion.div
                  key={agentProperty.id ?? index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  whileHover={{ y: -5 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.4,
                  }}
                  className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
                >
                  {/* Image Section */}
                  <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                    {agentProperty.companyLogo || agentProperty.profile_image ? (
                      <NextImage
                        src={
                          agentProperty.companyLogo ||
                          agentProperty.profile_image
                        }
                        alt={
                          agentProperty.companyName ||
                          agentProperty.profileName ||
                          'Agent'
                        }
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-yellow-50 text-5xl font-bold text-yellow-700">
                        {(
                          agentProperty.companyName?.[0] ||
                          agentProperty.profileName?.[0] ||
                          'A'
                        ).toUpperCase()}
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Verified Icon with Hover Text */}
                    <div className="absolute right-3 top-3 z-10">
                      <div className="group relative">
                        <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white shadow-md">
                          <BadgeCheck
                            size={21}
                            className="text-emerald-600"
                          />
                        </div>

                        <span className="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-md bg-gray-900 px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                          {t('AgentList.verified')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-4">
                      <h3
                        className="mb-2 line-clamp-1 text-lg font-bold text-gray-900 transition-colors group-hover:text-yellow-700"
                        title={agentProperty.companyName}
                      >
                        {agentProperty.companyName || 'Unknown Agent'}
                      </h3>

                      <div className="flex items-start gap-1.5 text-gray-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-0.5 flex-shrink-0 text-yellow-600"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>

                        <p className="line-clamp-2 text-sm leading-relaxed">
                          {[agentProperty.district, agentProperty.city]
                            .filter(Boolean)
                            .join(', ') || 'Location N/A'}
                        </p>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="my-auto border-t border-gray-100" />

                    {/* Footer Section */}
                    <div className="mt-4 grid grid-cols-2 items-end gap-4 pt-4">
                      <div className="flex flex-col">
                        <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                          {t('AgentList.status')}
                        </span>

                        <p className="text-sm font-semibold text-gray-700">
                          {agentProperty.isActive
                            ? t('AgentList.active')
                            : t('AgentList.inactive')}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={event => {
                            event.stopPropagation()
                            router.push(
                              `/agent-profile/${agentProperty.profileName}`,
                            )
                          }}
                          className="cursor-pointer rounded-lg border border-yellow-100 bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-700 transition-colors hover:bg-yellow-100"
                        >
                          {t('AgentList.view_profile')}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center">
              <Pagination
                totalItems={totalNumber}
                itemsPerPage={limit}
                currentPage={page}
                onPageChange={changePage}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default AgentListPage
