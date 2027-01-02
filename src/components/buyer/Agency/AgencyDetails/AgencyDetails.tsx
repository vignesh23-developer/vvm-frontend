'use client'

import { useEffect, useMemo, useState, useRef, useCallback, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import AgentCompanyProfile from '@/app/(buyer)/(site)/agents-list/(dto)/agentCompanyProfile'
import {
  fetchAgencyByProfileNamePublic,
  fetchAgentListingsPublic,
} from '@/lib/api/agentProfilePublic'
import { mockAgents, mockAgentProperties, USE_MOCK_DATA } from '@/app/(buyer)/(site)/agents-list/mockAgents'
import { toast } from 'react-hot-toast'
import Button from '@/components/ui/CustomComponent/Button/Button'
import CustumLoader from '@/components/ui/CustomComponent/Loader/CustomLoader'
import PropertyCard from '@/components/buyer/PropertyCard/PropertyCard'
import {
  Loader2,
  CalendarDays,
  Building2,
  Handshake,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  CircleUserRound,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Captions,
  ChartBarStacked,
  Ruler,
  IndianRupee,
  Users,
  TrendingUp,
  Shield,
  Sparkles,
  Share2,
  BarChart3,
  Eye,
  MessageSquare,
  Plus,
} from 'lucide-react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/utils/converter/formatPrice'
import { PopularPropertyDto } from '@/components/buyer/LandingPage/PopularProperties/dto/popularPropertiesDto'
import { useSimilarProperties } from '@/app/(buyer)/(site)/propertyDetails/(hooks)/useSimilarProperties'
import { usePopularProperties } from '@/components/buyer/LandingPage/PopularProperties/hooks/usePopularProperties'
import { getUserRoles, hasRole, Roles } from '@/utils/roles/roles'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'


interface InfoItemProps {
  label: string
  value: string
  icon?: ReactNode
  href?: string
}

function InfoItem({ label, value, icon, href }: InfoItemProps) {
  const content = (
    <div className="flex items-start gap-3 rounded-2xl bg-stone-50/70 px-4 py-3">
      {icon ? <span className="mt-1 text-amber-600">{icon}</span> : null}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-stone-800">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} className="block transition hover:text-amber-600">
        {content}
      </a>
    )
  }

  return content
}

const PROPERTIES_PER_PAGE = 6
const DEFAULT_TABS = ['All']

const extractYouTubeVideoId = (rawUrl: string): string | null => {
  try {
    const url = new URL(rawUrl)
    const host = url.hostname.toLowerCase()

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0]
      return id ? id : null
    }

    if (host.endsWith('youtube.com')) {
      if (url.pathname === '/watch') {
        return url.searchParams.get('v')
      }

      const parts = url.pathname.split('/').filter(Boolean)
      if (parts[0] === 'embed' && parts[1]) return parts[1]
      if (parts[0] === 'shorts' && parts[1]) return parts[1]
    }
  } catch {
    // ignore invalid URLs
  }

  return null
}

const getMediaPreviewImageSrc = (rawUrl?: string | null): string => {
  if (!rawUrl) return '/villa.png'

  const youTubeId = extractYouTubeVideoId(rawUrl)
  if (youTubeId) {
    return `https://i.ytimg.com/vi/${youTubeId}/hqdefault.jpg`
  }

  return rawUrl
}

const getPropertyCategoryName = (property: any): string => {
  const rawName = property?.property_category?.name ?? ''

  return typeof rawName === 'string' ? rawName.trim() : ''
}

const getEmptyStateCopy = (tab?: string) => {
  if (!tab || tab === DEFAULT_TABS[0]) {
    return {
      title: 'No properties available yet',
      subtitle: "This agency hasn't published any properties just yet. Please check back soon.",
    }
  }

  return {
    title: `No ${tab} properties available`,
    subtitle: `This agency doesn't have any properties listed under ${tab.toLowerCase()} right now.`,
  }
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export default function AgencyDetails({ decodedName }: { decodedName: string }) {
  const t = useTranslations()
  const router = useRouter()
  const { user } = useAuth()
  const userRoles = getUserRoles(user)
  // Simplified flag: true if user is ADMIN or AGENT
  const isAdmin = hasRole(userRoles, [Roles.ADMIN])
  const isAgent = hasRole(userRoles, [Roles.AGENT])
  const [selectedTab, setSelectedTab] = useState<string>()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isSharing, setIsSharing] = useState<boolean>(false)
  const [isContactRevealed, setIsContactRevealed] = useState(false)
  const [isContactConfirmOpen, setIsContactConfirmOpen] = useState(false)
  const [consentShareContact, setConsentShareContact] = useState(false)
  const [consentPlatformDisclaimer, setConsentPlatformDisclaimer] = useState(false)

  const canAcceptContact = consentShareContact && consentPlatformDisclaimer

  const closeContactConfirmModal = () => {
    setIsContactConfirmOpen(false)
    setConsentShareContact(false)
    setConsentPlatformDisclaimer(false)
  }
  const [agentIdProperties, setAgentIdProperties] = useState<any>(null)
  const [agencyData, setAgencyData] = useState<AgentCompanyProfile | null>(null)
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [selectedAgent, setSelectedAgent] = useState<string>('All')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [carouselScrollPosition, setCarouselScrollPosition] = useState(0)
  const carouselRef = useRef<HTMLDivElement | null>(null)
  // Prevent duplicate fetches in React 18 strict mode/dev double renders
  const fetchedAgencyRef = useRef<string | null>(null)
  const useMockData = USE_MOCK_DATA

  const normalizedProperties = useMemo(() => (Array.isArray(agentIdProperties) ? agentIdProperties : []), [agentIdProperties])

  // Derive tabs from property category names (property_category_name) instead of listing_type
  const availableTabs = useMemo(() => {
    if (!normalizedProperties.length) return [...DEFAULT_TABS]

    const categoryNames = normalizedProperties.map(getPropertyCategoryName).filter(Boolean)
    const uniqueCategories = Array.from(new Set(categoryNames))

    return [DEFAULT_TABS[0], ...uniqueCategories]
  }, [normalizedProperties])

  useEffect(() => {
    if (!availableTabs.length) return
    if (!availableTabs.includes(selectedTab as string)) {
      setSelectedTab(availableTabs[0])
    }
  }, [availableTabs, selectedTab])

  const categoryFilteredProperties = useMemo(() => {
    if (!normalizedProperties.length) return []
    if (!selectedTab || selectedTab === DEFAULT_TABS[0]) return normalizedProperties

    return normalizedProperties.filter((property: any) => getPropertyCategoryName(property) === selectedTab)
  }, [normalizedProperties, selectedTab])

  const agentsInActiveCategory = useMemo(() => {
    if (!categoryFilteredProperties.length) return []

    const names = new Set<string>()
    categoryFilteredProperties.forEach((property: any) => {
      const name = property.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
      names.add(name)
    })
    return Array.from(names)
  }, [categoryFilteredProperties, agencyData])

  const agentFilteredProperties = useMemo(() => {
    if (selectedAgent === 'All') return categoryFilteredProperties

    return categoryFilteredProperties.filter((property: any) => {
      const name = property.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
      return name === selectedAgent
    })
  }, [categoryFilteredProperties, selectedAgent, agencyData])

  const PROPERTIES_PER_PAGE = 6

  const totalPages = useMemo(() => {
    if (!agentFilteredProperties.length) return 0
    return Math.ceil(agentFilteredProperties.length / PROPERTIES_PER_PAGE)
  }, [agentFilteredProperties])

  const paginatedProperties = useMemo(() => {
    if (!agentFilteredProperties.length) return []
    const start = (currentPage - 1) * PROPERTIES_PER_PAGE
    return agentFilteredProperties.slice(start, start + PROPERTIES_PER_PAGE)
  }, [agentFilteredProperties, currentPage])

  const paginatedGroupedAgents = useMemo(() => {
    if (!paginatedProperties.length) return []

    const groups: {
      [key: string]: {
        name: string
        phone: string
        email: string
        properties: any[]
      }
    } = {}

    paginatedProperties.forEach((property: any) => {
      const name = property.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
      const phone = property.contact_phone || agencyData?.contact_phone || ''
      const email = property.contact_email || agencyData?.contact_email || ''

      const key = name.toLowerCase().trim()

      if (!groups[key]) {
        groups[key] = {
          name,
          phone,
          email,
          properties: [],
        }
      }
      groups[key].properties.push(property)
    })

    return Object.values(groups)
  }, [paginatedProperties, agencyData])

  const groupedAgents = useMemo(() => {
    if (!categoryFilteredProperties.length) return []

    const groups: {
      [key: string]: {
        name: string
        phone: string
        email: string
        properties: any[]
      }
    } = {}

    categoryFilteredProperties.forEach((property: any) => {
      const name = property.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
      const phone = property.contact_phone || agencyData?.contact_phone || ''
      const email = property.contact_email || agencyData?.contact_email || ''

      const key = name.toLowerCase().trim()

      if (!groups[key]) {
        groups[key] = {
          name,
          phone,
          email,
          properties: [],
        }
      }
      groups[key].properties.push(property)
    })

    return Object.values(groups)
  }, [categoryFilteredProperties, agencyData])

  useEffect(() => {
    setSelectedAgent('All')
    setCurrentPage(1)
  }, [selectedTab])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedAgent])

  useEffect(() => {
    setHovered(null)
  }, [selectedTab])

  const handleSeeMoreClick = (propertyId: number) => {
    if (!propertyId) return
    router.push(`/propertyDetails/${propertyId}`)
  }

  useEffect(() => {
    if (!decodedName) return

    let isMounted = true

    const fetchAgencyDetails = async () => {
      if (useMockData) {
        setIsFetching(true)
        // Find mock agent by profileName (decodedName)
        const mockAgent = mockAgents.find(a => a.profileName === decodedName)
        if (mockAgent) {
          setAgencyData(mockAgent)
          const properties = (mockAgentProperties[mockAgent.id] || []).map((p, index) => {
            if (index % 2 === 0) {
              return {
                ...p,
                contact_name: 'Sarah Connor',
                contact_phone: '+91 98765 43211',
                contact_email: 'sarah@premiumrealty.com',
                status: 'AVAILABLE',
              }
            } else {
              return {
                ...p,
                contact_name: 'Michael Scott',
                contact_phone: '+91 98765 43212',
                contact_email: 'michael@premiumrealty.com',
                status: 'SOLD',
              }
            }
          })
          setAgentIdProperties(properties)
          setSelectedTab(DEFAULT_TABS[0])
        } else {
          setAgencyData(null)
          setFetchError('Mock Agent not found')
        }
        setIsFetching(false)
        return
      }

      setIsFetching(true)
      setFetchError(null)

      try {
        const payload = await fetchAgencyByProfileNamePublic(decodedName)

        if (!isMounted) return

        if (payload?.id) {
          setIsLoading(true)
          const agentProperties = await fetchAgentListingsPublic(payload.id)
          setIsLoading(false)

          if (!isMounted) return

          setAgentIdProperties(Array.isArray(agentProperties) ? agentProperties : [])
          setSelectedTab(DEFAULT_TABS[0])
        } else {
          setAgentIdProperties([])
          setSelectedTab(DEFAULT_TABS[0])
        }

        setAgencyData(payload)

        if (!payload) {
          setFetchError(t('AgencyDetails.no_results'))
        }
      } catch {
        if (!isMounted) return
        setAgencyData(null)
        setAgentIdProperties([])
        setFetchError(t('AgencyDetails.fetch_error'))
      } finally {
        setIsFetching(false)
      }
    }

    void fetchAgencyDetails()

    return () => {
      isMounted = false
    }
  }, [decodedName, t])

  useEffect(() => {
    setIsContactRevealed(false)
    setIsContactConfirmOpen(false)
  }, [decodedName])

  const establishedYear = useMemo(() => {
    if (!agencyData?.createdAt) return '_'
    const year = new Date(agencyData.createdAt).getFullYear()
    return Number.isNaN(year) ? '_' : String(year)
  }, [agencyData?.createdAt])

  const highlightStats = useMemo(
    () => {
      const visibleListings = normalizedProperties.length
      const visibleActive = normalizedProperties.filter(
        (property: any) => (property.status ?? 'AVAILABLE') === 'AVAILABLE',
      ).length

      return [
        {
          label: 'Total Listings',
          value: isLoading ? '_' : visibleListings,
          Icon: Building2,
        },
        {
          label: 'Active Properties',
          value: isLoading ? '_' : visibleActive,
          Icon: Sparkles,
        },
        {
          label: 'Company Name',
          value: agencyData?.companyName || '_',
          Icon: Handshake,
        },
      ]
    },
    [agencyData, normalizedProperties, isLoading],
  )

  // buyer can't see contact details unless admin or agent
  const isCheckPropertiesOwner = user && agencyData && user.id === agencyData.userId
  const onlyAdminOrAgentCanViewContactDetails = isCheckPropertiesOwner || isAdmin
  // const onlyAdminOrAgentCanViewContactDetails = isAgent || isAdmin

  const fullAddress = useMemo(() => {
    // Agent & Admin _ full address
    if (onlyAdminOrAgentCanViewContactDetails) {
      const parts = [agencyData?.address_line].filter(Boolean)

      return parts.join(', ')
    }

    // Others _ only district & city
    return [agencyData?.district, agencyData?.city].filter(Boolean).join(', ')
  }, [
    isAgent,
    isAdmin,
    agencyData?.address_line,
    agencyData?.city,
    agencyData?.district,
    agencyData?.state,
    agencyData?.postal_code,
    agencyData?.country,
  ])

  const serviceRegions = useMemo(() => {
    const regions = [agencyData?.district, agencyData?.state, agencyData?.country].filter(Boolean)
    return regions.length ? regions.join(', ') : '_'
  }, [agencyData?.district, agencyData?.state, agencyData?.country])

  const contactPhone = agencyData?.contact_phone || agencyData?.user?.phoneNumber || ''
  const contactEmail = agencyData?.contact_email || agencyData?.user?.email || ''
  const profileTitle = agencyData?.profileName || agencyData?.companyName || name
  const contactName = agencyData?.contact_name || agencyData?.user?.firstName || ''
  const companyLogo = agencyData?.companyLogo || '/agency.png'
  const isVerified = Boolean(agencyData?.user?.isKycVerified)

  // Agency Insights Data - Property Insights style
  const agencyInsights = useMemo(
    () => [
      {
        label: 'Number of Reports',
        value: 0, // Not available in current backend stats
        icon: BarChart3,
      },
      {
        label: 'Total Enquiries',
        value: agencyData?.agentStats?.totalEnquiriesReceived || 0,
        icon: MessageSquare,
      },
      {
        label: 'Page Views',
        value: agencyData?.agentStats?.totalViews || 0,
        icon: Eye,
      },
    ],
    [agencyData],
  )

  const handleShare = useCallback(async () => {
    if (typeof window !== 'undefined' && decodedName) {
      setIsSharing(true)
      try {
        const url = window.location.href
        if (navigator.share) {
          await navigator.share({
            title: profileTitle || 'Agency',
            text: `Check out this agency: ${profileTitle}`,
            url: url,
          })
          toast.success('Shared successfully')
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(url)
          toast.success('Link copied to clipboard!')
        } else {
          // Fallback for older browsers
          const textArea = document.createElement('textarea')
          textArea.value = url
          document.body.appendChild(textArea)
          textArea.select()
          document.execCommand('copy')
          document.body.removeChild(textArea)
          toast.success('Link copied to clipboard!')
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err)
        }
      } finally {
        setIsSharing(false)
      }
    }
  }, [decodedName, profileTitle])

  // Fetch similar properties from backend
  const { similarProperties, isLoadingSimilar } = useSimilarProperties({
    city: agencyData?.city,
    propertyCategoryId: undefined, // Can be set if needed
    excludeId: undefined,
    limit: 8,
  })

  // Fallback: if search-based similar properties are empty, use popular properties list
  const { items: popularSimilarProperties, isLoading: isLoadingPopularSimilar } = usePopularProperties({
    limit: 8,
  })

  // Filter similar properties (exclude current agency's properties)
  const filteredSimilarProperties = useMemo(() => {
    const base =
      Array.isArray(similarProperties) && similarProperties.length > 0
        ? similarProperties
        : Array.isArray(popularSimilarProperties)
          ? popularSimilarProperties
          : []

    // Exclude properties from current agency
    const agencyPropertyIds = new Set(normalizedProperties.map((p: any) => p.id))
    return base.filter((prop: any) => !agencyPropertyIds.has(prop.id)).slice(0, 8)
  }, [similarProperties, popularSimilarProperties, normalizedProperties])

  // Skeleton Loader Component
  const PropertyGallerySkeleton = () => (
    <div className="w-full max-w-7xl space-y-6 mt-8">
      {/* Filter Buttons Skeleton */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-9 w-24 animate-pulse rounded-full bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200" />
        ))}
      </div>

      {/* Property Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <motion.div
            key={i}
            className="relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg animate-pulse"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <div className="w-full h-64 sm:h-72 lg:h-80 bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200" />
            <div className="p-4 space-y-3">
              <div className="h-4 w-3/4 bg-stone-200 rounded" />
              <div className="h-4 w-1/2 bg-stone-200 rounded" />
              <div className="flex gap-2">
                <div className="h-6 w-16 bg-stone-200 rounded" />
                <div className="h-6 w-20 bg-stone-200 rounded" />
              </div>
              <div className="h-8 w-full bg-stone-200 rounded-lg" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-50 py-10 px-4 sm:px-6 lg:px-0">
      <div className="mx-auto w-full px-10 space-y-10">
        <nav className="flex items-center gap-2 text-sm text-stone-500">
          <Link href="/" className="font-medium text-stone-700 transition hover:text-amber-600">
            {t('Navbar.home')}
          </Link>
          <span>/</span>
          <span className="text-stone-400">{t('Navbar.subMenus.agency_details')}</span>
        </nav>

        {isFetching ? (
          <CustumLoader text="Loading agency details..." />
        ) : (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Profile Info */}
              <div className="lg:col-span-2 flex flex-col">
                <section className="flex-1 flex flex-col justify-between overflow-hidden rounded-3xl border border-yellow-200 bg-white shadow-sm">
                  <div className="p-6 sm:p-8 flex-1">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="w-full md:w-48 shrink-0">
                        <div className="relative aspect-square overflow-hidden rounded-2xl border border-stone-100 bg-stone-50 shadow-inner">
                          <Image src={companyLogo} alt={`${profileTitle} logo`} fill className="object-contain p-4" sizes="192px" priority />
                        </div>
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h1 className="text-3xl font-bold text-stone-900">{agencyData?.companyName}</h1>
                            {isVerified && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-100">
                                <ShieldCheck size={12} />
                                Verified
                              </span>
                            )}
                          </div>
                          {agencyData?.shortTitle && <p className="text-lg text-amber-700 font-medium">{agencyData.shortTitle}</p>}
                        </div>

                        <p className="text-sm leading-relaxed text-stone-600 line-clamp-4">
                          {agencyData?.description || 'This agency provides professional real estate services. Contact them for more details about their current listings and specialized areas.'}
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                          <div className="flex items-center gap-2 text-sm text-stone-500">
                            <MapPin size={16} className="text-amber-600" />
                            <span>{fullAddress}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-stone-500">
                            <CalendarDays size={16} className="text-amber-600" />
                            <span>Joined As {establishedYear}</span>
                          </div>
                        </div>

                        {/* Agency Stats Row */}
                        <div className="flex flex-wrap gap-6 pt-4 border-t border-stone-100 mt-2">
                          {highlightStats.map((stat) => (
                            <div key={stat.label} className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <stat.Icon size={18} />
                              </div>
                              <div>
                                <p className="text-base font-black text-stone-900 leading-none mb-1">{stat.value}</p>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 leading-none">{stat.label}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {isContactRevealed && (contactPhone || contactEmail) && (
                    <div className="border-t border-stone-100 bg-stone-50/50 px-6 py-4 flex flex-wrap gap-6">
                      {contactPhone && (
                        <a href={`tel:${contactPhone}`} className="flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-amber-600 transition-colors">
                          <Phone size={16} /> {contactPhone}
                        </a>
                      )}
                      {contactEmail && (
                        <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-amber-600 transition-colors">
                          <Mail size={16} /> {contactEmail}
                        </a>
                      )}
                    </div>
                  )}
                </section>
              </div>

              {/* Right Column: Stats & Actions */}
              <div className="flex flex-col">
                <section className="flex-1 rounded-3xl border border-stone-100 bg-white p-6 shadow-sm space-y-4 flex flex-col">
                  <h3 className="text-lg font-bold text-stone-900">Quick Actions</h3>
                  <div className="grid gap-3">
                    {isCheckPropertiesOwner && (
                      <>
                        <Link
                          href="/properties-registration"
                          className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-md shadow-emerald-200"
                        >
                          <Plus size={18} /> Add Property
                        </Link>
                        <Link
                          href={`/company-profile/${agencyData?.id}`}
                          className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-stone-200 font-bold text-stone-700 hover:bg-stone-50 transition-all"
                        >
                          <Building2 size={18} /> Edit Profile
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleShare}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-stone-200 font-bold text-stone-700 hover:bg-stone-50 transition-all"
                    >
                      <Share2 size={18} /> Share Profile
                    </button>
                    {(contactPhone || contactEmail) && (
                      <button
                        type="button"
                        onClick={() => setIsContactConfirmOpen(true)}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-amber-500 text-white font-bold hover:bg-amber-600 transition-all shadow-md shadow-amber-200"
                      >
                        <Phone size={18} /> Contact Agent
                      </button>
                    )}
                  </div>
                </section>
              </div>
            </div>

            {/* Property Listings Section - FULL WIDTH */}
            <section id="agency-listings-section" className="space-y-8 scroll-mt-24 w-full">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-stone-900">Agency Listings</h2>
                    {isCheckPropertiesOwner && (
                      <Link
                        href="/properties-registration"
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-full transition-all shrink-0"
                      >
                        <Plus size={12} /> Add Property
                      </Link>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                    <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                      {availableTabs.map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setSelectedTab(tab)}
                          className={cn(
                            "px-4 py-1.5 rounded-full text-xs font-bold transition-all border shrink-0",
                            selectedTab === tab
                              ? "bg-[#2a1407] text-white border-[#2a1407]"
                              : "bg-white text-stone-600 border-stone-200 hover:border-amber-200"
                          )}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    {/* Agent Dropdown Selector */}
                    {!isLoading && agentsInActiveCategory.length >= 1 && (
                      <div className="relative shrink-0">
                        <select
                          value={selectedAgent}
                          onChange={(e) => setSelectedAgent(e.target.value)}
                          className="appearance-none bg-white text-stone-700 border border-stone-200 hover:border-amber-400 rounded-full px-4 py-1.5 pr-9 text-xs font-bold transition-all cursor-pointer shadow-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                        >
                          <option value="All">All Agents ({categoryFilteredProperties.length})</option>
                          {agentsInActiveCategory.map((name) => {
                            const count = categoryFilteredProperties.filter((p: any) => {
                              const pName = p.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
                              return pName === name
                            }).length
                            return (
                              <option key={name} value={name}>
                                {name} ({count})
                              </option>
                            )
                          })}
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-stone-400">
                          <ChevronDown size={14} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Agents Properties Grid List */}
              {isLoading ? (
                <PropertyGallerySkeleton />
              ) : paginatedProperties.length > 0 ? (
                <div className="space-y-12">
                  {paginatedGroupedAgents.map((agent) => {
                    const agentId = `agent-section-${agent.name.toLowerCase().replace(/\s+/g, '-')}`
                    const initials = agent.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .substring(0, 2)
                      .toUpperCase()

                    return (
                      <motion.div
                        key={agent.name}
                        id={agentId}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6 scroll-mt-24"
                      >
                        {/* Agent Header */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-3xl bg-stone-50/70 border border-stone-200/50 shadow-sm">
                          {/* Left: Agent Info and Stats */}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                            <div className="flex items-center gap-4">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-[#2a1407] to-[#4e2812] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                {initials || <CircleUserRound size={24} />}
                              </div>
                              <div>
                                <h3 className="text-lg font-extrabold text-stone-900">{agent.name}</h3>
                                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Associated Agent</p>
                              </div>
                            </div>

                            {/* Stats Row */}
                            {(() => {
                              const fullAgentProperties = categoryFilteredProperties.filter((p: any) => {
                                const pName = p.contact_name || agencyData?.contact_name || agencyData?.companyName || 'Associated Agent'
                                return pName === agent.name
                              })
                              const totalListings = fullAgentProperties.length
                              const activeListings = fullAgentProperties.filter(
                                (p: any) => (p.status ?? 'AVAILABLE') === 'AVAILABLE',
                              ).length
                              const closedListings = fullAgentProperties.filter(
                                (p: any) => p.status === 'SOLD' || p.status === 'RENTED',
                              ).length

                              return (
                                <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-2xl border border-stone-200/40 shadow-inner">
                                  <div className="text-center px-1">
                                    <span className="block text-xs font-extrabold text-stone-700">{totalListings}</span>
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">Total</span>
                                  </div>
                                  <div className="h-6 w-px bg-stone-200" />
                                  <div className="text-center px-1">
                                    <span className="block text-xs font-extrabold text-emerald-600">{activeListings}</span>
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">Active</span>
                                  </div>
                                  <div className="h-6 w-px bg-stone-200" />
                                  <div className="text-center px-1">
                                    <span className="block text-xs font-extrabold text-amber-600">{closedListings}</span>
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">Closed</span>
                                  </div>
                                </div>
                              )
                            })()}
                          </div>

                          {/* Right: Pagination and Contact Buttons */}
                          <div className="flex flex-wrap items-center gap-4">
                            {/* Pagination Numbers (on the right side of Agent Header) */}
                            {totalPages > 1 && (
                              <div className="flex items-center gap-1 bg-white/60 backdrop-blur-sm p-1 rounded-2xl border border-stone-200/40 shadow-inner">
                                <button
                                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                  disabled={currentPage === 1}
                                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all bg-white text-stone-600 hover:border-amber-300 disabled:opacity-50 disabled:cursor-not-allowed border border-stone-100"
                                  aria-label="Previous page"
                                >
                                  <ChevronLeft size={14} />
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                  <button
                                    key={pageNum}
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={cn(
                                      "w-8 h-8 rounded-xl font-bold text-xs transition-all",
                                      currentPage === pageNum
                                        ? "bg-amber-500 text-white shadow-md shadow-amber-200"
                                        : "bg-white text-stone-600 border border-stone-100 hover:border-amber-300"
                                    )}
                                  >
                                    {pageNum}
                                  </button>
                                ))}

                                <button
                                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                  disabled={currentPage === totalPages}
                                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all bg-white text-stone-600 hover:border-amber-300 disabled:opacity-50 disabled:cursor-not-allowed border border-stone-100"
                                  aria-label="Next page"
                                >
                                  <ChevronRight size={14} />
                                </button>
                              </div>
                            )}

                            {/* Contact Actions */}
                            <div className="flex items-center gap-2">
                              {/* Temporarily disabled: Call Agent
                              {isContactRevealed && agent.phone && (
                                <a
                                  href={`tel:${agent.phone}`}
                                  className="flex h-9 px-3 items-center gap-1.5 rounded-xl border border-stone-200 bg-white text-xs font-bold text-stone-700 hover:border-amber-400 hover:text-amber-700 transition-all shadow-sm"
                                >
                                  <Phone size={14} className="text-stone-500" /> Call Agent
                                </a>
                              )}
                              */}
                              {isContactRevealed && agent.email && (
                                <a
                                  href={`mailto:${agent.email}`}
                                  className="flex h-9 px-3 items-center gap-1.5 rounded-xl border border-stone-200 bg-white text-xs font-bold text-stone-700 hover:border-amber-400 hover:text-amber-700 transition-all shadow-sm"
                                >
                                  <Mail size={14} className="text-stone-500" /> Email
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Properties Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                          {agent.properties.map((item: any) => (
                            <PropertyCard
                              key={item.id}
                              id={String(item.id)}
                              title={item.title}
                              description={item.description || ''}
                              price={String(item.price)}
                              property_size={item.property_size}
                              property_size_unit={item.property_size_unit}
                              status={item.status || 'Active'}
                              listing_type={item.listing_type}
                              address_line={item.address_line || ''}
                              district={item.district || ''}
                              city={item.city || ''}
                              state={item.state || ''}
                              postal_code={item.postal_code || ''}
                              approval_status={item.approval_status || 'APPROVED'}
                              favorite_count={item.favorite_count || 0}
                              media={item.media}
                              property_category={item.property_category}
                              onPrimaryAction={() => handleSeeMoreClick(item.id)}
                              handleFavorite={() => { }}
                              isVerified={item.isVerified}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-stone-200">
                  <p className="text-stone-500">No properties found in this category.</p>
                </div>
              )}
            </section>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Content - 2 columns */}
                <div className="lg:col-span-2 space-y-8"></div>

                {/* Right Sidebar - 1 column */}
                <motion.aside
                  className="space-y-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                ></motion.aside>
              </div>
            </div>
          </div>
        )}
      </div>
      <AnimatePresence>
        {isContactConfirmOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContactConfirmModal}
          >
            <motion.div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Phone size={22} />
              </div>

              <h3 className="text-xl font-bold text-stone-900">
                Contact Agent
              </h3>

              <p className="mt-1.5 text-sm leading-6 text-stone-600">
                Please review and accept the terms &amp; conditions to view this agent&apos;s contact details.
              </p>

              <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50/80 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Terms &amp; Conditions
                </p>

                <div className="mt-3 space-y-3">
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-stone-700">
                    <input
                      type="checkbox"
                      checked={consentShareContact}
                      onChange={(e) => setConsentShareContact(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-stone-300 accent-amber-500"
                    />
                    <span>
                      I consent to share my email address and contact number with the property owner or agent for further communication.
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-stone-700">
                    <input
                      type="checkbox"
                      checked={consentPlatformDisclaimer}
                      onChange={(e) => setConsentPlatformDisclaimer(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-stone-300 accent-amber-500"
                    />
                    <span>
                      I agree that Vaazhga Valamudan is a property listing platform. Buyers are responsible for independently verifying ownership, documents, and approvals before any transaction.
                    </span>
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeContactConfirmModal}
                  className="rounded-xl border border-stone-200 px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={!canAcceptContact}
                  onClick={() => {
                    if (!canAcceptContact) return
                    setIsContactRevealed(true)
                    closeContactConfirmModal()
                  }}
                  className={`rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all ${
                    canAcceptContact
                      ? 'bg-amber-500 hover:bg-amber-600 cursor-pointer'
                      : 'bg-amber-300 cursor-not-allowed opacity-70'
                  }`}
                >
                  Accept &amp; View
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}








