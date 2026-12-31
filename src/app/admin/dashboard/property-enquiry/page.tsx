'use client'

import { Calendar, ChevronDown, Eye, Mail, MapPin, MessageSquare, Phone, RefreshCw, Building2, Users } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import DataTable from '@/components/ui/CustomComponent/Tables/DataTable'
import { usePropertyEnquiry } from '@/app/admin/dashboard/property-enquiry/(hooks)/usePropertyEnquiry'
import { PropertyEnquiry } from '@/app/admin/dashboard/property-enquiry/(dto)/PropertyEnquiryType'
import CustomLoader from '@/components/ui/CustomComponent/Loader/CustomLoader'
import ModalComponent from '@/components/ui/CustomComponent/Modal/ModalComponent'
import { patchMethod } from '@/services/service'
import { appEndpoints } from '@/services/endpoints'
import {
  dashboardPageClass,
  DashboardPanel,
  DashboardPanelHeader,
  DashboardStatCard,
} from '@/components/dashboard/DashboardPrimitives'
import toast from 'react-hot-toast'
import { useSearchParams } from 'next/navigation'
import TrialRouteGuard from '@/components/agent/TrialRouteGuard'

const LEAD_STATUS_STORAGE_KEY = 'vvm_property_enquiry_lead_statuses'

type LeadStatusKey = 'new_lead' | 'attempt_call' | 'follow_up' | 'not_interested'

const LEAD_STATUS_OPTIONS: Array<{
  value: LeadStatusKey
  label: string
  pillClass: string
}> = [
  {
    value: 'not_interested',
    label: 'Not interested',
    pillClass: 'bg-red-700 text-white border-red-700',
  },
  {
    value: 'attempt_call',
    label: 'Attempt call',
    pillClass: 'bg-amber-100 text-[#2a1407] border-amber-200',
  },
  {
    value: 'follow_up',
    label: 'Follow up',
    pillClass: 'bg-green-100 text-green-800 border-green-200',
  },
  {
    value: 'new_lead',
    label: 'New lead',
    pillClass: 'bg-gray-100 text-gray-800 border-gray-200',
  },
]

function LeadStatusDropdown({
  value,
  onChange,
}: {
  value: LeadStatusKey
  onChange: (next: LeadStatusKey) => void
}) {
  const [open, setOpen] = useState(false)
  const [menuPos, setMenuPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 })
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const updatePosition = useCallback(() => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const menuWidth = 176
    const menuHeight = 200
    const spaceBelow = window.innerHeight - rect.bottom
    const top = spaceBelow < menuHeight && rect.top > menuHeight ? rect.top - menuHeight - 6 : rect.bottom + 6
    const left = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8))
    setMenuPos({ top, left })
  }, [])

  useEffect(() => {
    if (!open) return
    updatePosition()

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        buttonRef.current &&
        !buttonRef.current.contains(target) &&
        menuRef.current &&
        !menuRef.current.contains(target)
      ) {
        setOpen(false)
      }
    }

    const handleScrollOrResize = () => {
      updatePosition()
    }

    document.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('scroll', handleScrollOrResize, true)
    window.addEventListener('resize', handleScrollOrResize)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('scroll', handleScrollOrResize, true)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [open, updatePosition])

  const current =
    LEAD_STATUS_OPTIONS.find(opt => opt.value === value) ?? LEAD_STATUS_OPTIONS[3]

  return (
    <div className="inline-block text-left" onClick={e => e.stopPropagation()}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          if (!open) updatePosition()
          setOpen(prev => !prev)
        }}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition ${current.pillClass}`}
      >
        <span>{current.label}</span>
        <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            style={{ top: menuPos.top, left: menuPos.left }}
            onClick={e => e.stopPropagation()}
            className="fixed z-[9999] w-44 rounded-xl border border-gray-200 bg-white p-2 shadow-xl"
          >
            <div className="space-y-1.5">
              {LEAD_STATUS_OPTIONS.map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className="flex w-full items-center rounded-lg px-1.5 py-1 text-left transition hover:bg-gray-50"
                >
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${option.pillClass}`}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

const getEnquiryDate = (item: PropertyEnquiry): Date | null => {
  const raw = item.created_at || item.createdAt || item.updated_at
  if (!raw) return null
  const date = new Date(String(raw))
  return Number.isNaN(date.getTime()) ? null : date
}

export default function PropertyEnquiryPage() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [selectedEnquiry, setSelectedEnquiry] = useState<PropertyEnquiry | null>(null)
  const [leadStatuses, setLeadStatuses] = useState<Record<string, LeadStatusKey>>({})
  const markingReadIdsRef = useRef<Set<string>>(new Set())
  const handledQueryEnquiryRef = useRef<string | null>(null)
  const paramas = useSearchParams()
  const propertyId = paramas.get('propertyId')
  const queryEnquiryId = paramas.get('enquiryId')
  const { enquiries, total, error, isLoading, mutateEnquiries } = usePropertyEnquiry({ page, limit, propertyId: propertyId ?? undefined })

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const savedStatuses = window.localStorage.getItem(LEAD_STATUS_STORAGE_KEY)
      if (savedStatuses) {
        const parsedStatuses = JSON.parse(savedStatuses)
        if (parsedStatuses && typeof parsedStatuses === 'object') {
          setLeadStatuses(parsedStatuses as Record<string, LeadStatusKey>)
        }
      }
    } catch {
      // Ignore storage parse errors
    }
  }, [])

  const setEnquiryLeadStatus = useCallback(
    (id: string | number, nextStatus: LeadStatusKey) => {
      const key = String(id)
      const nextMap = { ...leadStatuses, [key]: nextStatus }
      setLeadStatuses(nextMap)
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(LEAD_STATUS_STORAGE_KEY, JSON.stringify(nextMap))
        } catch {
          // Ignore storage write errors
        }
      }
    },
    [leadStatuses],
  )

  const isEnquiryRead = useCallback((item: PropertyEnquiry): boolean => {
    return Boolean(item.isRead ?? item.is_read ?? item.readAt ?? item.read_at)
  }, [])

  const markEnquiryAsReadOnServer = useCallback(
    async (item: PropertyEnquiry) => {
      const idKey = String(item.id)
      if (isEnquiryRead(item) || markingReadIdsRef.current.has(idKey)) {
        return
      }

      markingReadIdsRef.current.add(idKey)
      try {
        let res = await patchMethod(appEndpoints.markEnquiryAsRead(item.id), {})
        if (res.error && Number(res.status) === 404) {
          res = await patchMethod(appEndpoints.updateEnquiryStatus(item.id), {
            status: 'READ',
            isRead: true,
          })
        }

        if (!res.error) {
          await mutateEnquiries()
          window.dispatchEvent(new CustomEvent('badges-refresh'))
        } else {
          toast.error(res.message || 'Failed to update enquiry read status')
        }
      } catch (err) {
        console.error('Failed to mark enquiry as read:', err)
      } finally {
        markingReadIdsRef.current.delete(idKey)
      }
    },
    [isEnquiryRead, mutateEnquiries],
  )

  const handleViewEnquiry = useCallback(
    (row: PropertyEnquiry) => {
      setSelectedEnquiry(row)
      if (!isEnquiryRead(row)) {
        void markEnquiryAsReadOnServer(row)
      }
    },
    [isEnquiryRead, markEnquiryAsReadOnServer],
  )

  useEffect(() => {
    if (!queryEnquiryId || !enquiries?.length) return
    if (handledQueryEnquiryRef.current === queryEnquiryId) return
    const match = enquiries.find(item => String(item.id) === String(queryEnquiryId))
    if (match) {
      handledQueryEnquiryRef.current = queryEnquiryId
      handleViewEnquiry(match)
    }
  }, [enquiries, handleViewEnquiry, queryEnquiryId])

  const unreadCount = useMemo(
    () => (enquiries ?? []).filter(item => !isEnquiryRead(item)).length,
    [enquiries, isEnquiryRead],
  )

  const uniquePropertyCount = useMemo(() => {
    const titles = new Set(
      (enquiries ?? [])
        .map(item => (item.property?.title || item.title || '').trim())
        .filter(Boolean),
    )
    return titles.size
  }, [enquiries])

  // Columns definition
  const columns = useMemo(
    () => [
      {
        field: 'created_at',
        title: 'Date & Time',
        sortable: true,
        filterable: true,
        render: (_value: unknown, item: PropertyEnquiry) => {
          const date = getEnquiryDate(item)
          if (!date) return <span className="text-xs text-gray-400">N/A</span>
          return (
            <div className="min-w-[130px] text-xs">
              <p className="flex items-center gap-1 font-medium text-gray-800">
                <Calendar size={12} className="shrink-0 text-yellow-700" />
                <span>{date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </p>
              <p className="mt-0.5 pl-4 text-gray-500">
                {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
              </p>
            </div>
          )
        },
      },
      {
        field: 'name',
        title: 'Enquirer',
        sortable: true,
        filterable: true,
        render: (value: unknown, item: PropertyEnquiry) => {
          const read = isEnquiryRead(item)
          const name = String(value || 'N/A')
          const initial = name.trim().charAt(0).toUpperCase() || 'U'
          return (
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  read
                    ? 'border-gray-200 bg-gray-100 text-gray-600'
                    : 'border-yellow-300 bg-yellow-100 text-[#2a1407]'
                }`}
              >
                {initial}
              </span>
              <span className={read ? 'font-normal text-gray-700' : 'font-semibold text-[#2a1407]'}>{name}</span>
            </div>
          )
        },
      },
      {
        field: 'title',
        title: 'Property',
        sortable: true,
        filterable: true,
        render: (_value: unknown, item: PropertyEnquiry) => {
          const read = isEnquiryRead(item)
          const title = item.property?.title || item.title || 'N/A'
          const location = [item.property?.city || item.city, item.property?.district || item.district]
            .filter(Boolean)
            .join(', ')

          return (
            <div className="min-w-[180px]">
              <p className={read ? 'font-medium text-gray-700' : 'font-bold text-[#2a1407]'}>{title}</p>
              {location && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                  <MapPin size={12} className="shrink-0 text-yellow-700" />
                  <span>{location}</span>
                </p>
              )}
            </div>
          )
        },
      },
      {
        field: 'listing_type',
        title: 'Listing Type',
        sortable: true,
        filterable: true,
        render: (_value: unknown, item: PropertyEnquiry) => {
          const listingType = item.property?.listing_type || item.listing_type || 'N/A'
          return (
            <span className="inline-flex items-center rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-[#2a1407]">
              {String(listingType).toUpperCase()}
            </span>
          )
        },
      },
      {
        field: 'email',
        title: 'Email',
        sortable: true,
        filterable: true,
        render: (value: unknown) => {
          const email = String(value || '').trim()
          if (!email) return <span className="text-gray-400">N/A</span>
          return (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 text-sm text-[#2a1407] hover:underline"
              onClick={e => e.stopPropagation()}
            >
              <Mail size={13} className="shrink-0 text-yellow-700" />
              <span>{email}</span>
            </a>
          )
        },
      },
      {
        field: 'phone',
        title: 'Mobile Number',
        sortable: true,
        filterable: true,
        render: (value: unknown) => {
          const phone = String(value || '').trim()
          if (!phone) return <span className="text-gray-400">N/A</span>
          return (
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#2a1407] hover:underline"
              onClick={e => e.stopPropagation()}
            >
              <Phone size={13} className="shrink-0 text-yellow-700" />
              <span>{phone}</span>
            </a>
          )
        },
      },
      {
        field: 'status',
        title: 'Status',
        sortable: true,
        filterable: false,
        render: (_value: unknown, item: PropertyEnquiry) => {
          const currentStatus: LeadStatusKey = leadStatuses[String(item.id)] ?? 'new_lead'
          return (
            <LeadStatusDropdown
              value={currentStatus}
              onChange={nextStatus => {
                setEnquiryLeadStatus(item.id, nextStatus)
                if (nextStatus !== 'new_lead' && !isEnquiryRead(item)) {
                  void markEnquiryAsReadOnServer(item)
                }
              }}
            />
          )
        },
      },
    ],
    [isEnquiryRead, leadStatuses, markEnquiryAsReadOnServer, setEnquiryLeadStatus],
  )

  const actions = useMemo(
    () => [
      {
        label: 'View',
        title: 'View enquiry details',
        icon: Eye,
        color: '#2a1407',
        onClick: (row: PropertyEnquiry) => {
          handleViewEnquiry(row)
        },
      },
    ],
    [handleViewEnquiry],
  )

  const fetchEnquiries = useCallback(async () => {
    const latestEnquiries = (enquiries ?? []) as PropertyEnquiry[]
    return {
      data: latestEnquiries,
      totalItems: typeof total === 'number' && total > 0 ? total : latestEnquiries.length,
    }
  }, [enquiries, total])

  const handleRefresh = async () => {
    try {
      await mutateEnquiries()
      toast.success('Enquiries refreshed')
    } catch (error) {
      toast.error('Failed to refresh property enquiries')
      console.error('Error refreshing enquiries:', error)
    }
  }

  // Handle loading and error states
  if (error) {
    return (
      <div className={dashboardPageClass}>
        <DashboardPanel>
          <p className="text-sm font-medium text-red-600">Failed to load property enquiries.</p>
          <button
            type="button"
            onClick={handleRefresh}
            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-[#2a1407] hover:bg-yellow-50"
          >
            <RefreshCw size={15} /> Try Again
          </button>
        </DashboardPanel>
      </div>
    )
  }

  if (isLoading) return <CustomLoader text="Loading property enquiries..." />

  const selectedTitle = selectedEnquiry?.property?.title || selectedEnquiry?.title || 'Property Enquiry'
  const selectedLocation = [
    selectedEnquiry?.property?.city || selectedEnquiry?.city,
    selectedEnquiry?.property?.district || selectedEnquiry?.district,
  ]
    .filter(Boolean)
    .join(', ')
  const selectedListingType = selectedEnquiry?.property?.listing_type || selectedEnquiry?.listing_type
  const selectedMessage = typeof selectedEnquiry?.message === 'string' ? selectedEnquiry.message.trim() : ''
  const selectedCreatedAt =
    typeof selectedEnquiry?.created_at === 'string' || typeof selectedEnquiry?.createdAt === 'string'
      ? new Date(String(selectedEnquiry?.created_at || selectedEnquiry?.createdAt))
      : null

  // Render UI
  return (
    <TrialRouteGuard
      featureKeys={['property_enquiries', 'enquiries', 'leads']}
      featureLabel="Property Enquiries"
    >
    <div className={dashboardPageClass}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#2a1407] sm:text-2xl">Property Enquiries</h1>
          <p className="mt-1 text-sm text-gray-600">
            {propertyId
              ? 'Showing buyer enquiries for the selected property.'
              : 'Track and follow up on buyer enquiries across your property listings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center gap-2 rounded-lg border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-[#2a1407] shadow-sm transition hover:bg-yellow-50"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <DashboardStatCard label="Total Enquiries" value={total ?? 0} Icon={MessageSquare} />
        <DashboardStatCard label="Unread Enquiries" value={unreadCount} Icon={Users} />
        <DashboardStatCard label="Properties Enquired" value={uniquePropertyCount} Icon={Building2} />
      </section>

      {/* Table / Empty State */}
      <DashboardPanel>
        <DashboardPanelHeader
          title="Buyer Enquiries"
          subtitle="Click phone or email to contact directly, or select View for full details."
          icon={MessageSquare}
        />

        {enquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-yellow-200 bg-yellow-50/30 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-200 bg-yellow-100 text-[#2a1407]">
              <MessageSquare size={22} />
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#2a1407]">No property enquiries yet</h3>
            <p className="mt-1 max-w-sm text-sm text-gray-600">
              When buyers enquire about your properties, their contact details and messages will appear here.
            </p>
          </div>
        ) : (
          <DataTable<PropertyEnquiry>
            columns={columns}
            actions={actions}
            fetchData={fetchEnquiries}
            reloadKey={enquiries}
            loading={isLoading}
            allowExport
            allowGrouping
            allowRefresh
            onRefresh={handleRefresh}
            initialPage={page}
            pageSize={limit}
            totalItemsData={total}
            totalPageData={Math.ceil(total / limit)}
            pageSizeOptions={[5, 10, 25, 50, 100]}
            setPage={setPage}
            setCurrentPageSize={setLimit}
          />
        )}
      </DashboardPanel>

      {/* Enquiry Details Modal */}
      <ModalComponent
        open={Boolean(selectedEnquiry)}
        onClose={() => setSelectedEnquiry(null)}
        title="Enquiry Details"
        widthClass="max-w-lg"
        footer={null}
        scrollable
      >
        {selectedEnquiry && (
          <div className="space-y-4">
            <div className="rounded-xl border border-yellow-200 bg-yellow-50/40 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Property</p>
                  <h3 className="mt-0.5 text-base font-bold text-[#2a1407]">{selectedTitle}</h3>
                  {selectedLocation && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                      <MapPin size={13} className="text-yellow-700" />
                      {selectedLocation}
                    </p>
                  )}
                </div>
                {selectedListingType && (
                  <span className="rounded-full border border-yellow-200 bg-white px-3 py-1 text-xs font-semibold text-[#2a1407]">
                    {String(selectedListingType).toUpperCase()}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Buyer Name</p>
                <p className="mt-1 text-sm font-semibold text-[#2a1407]">{selectedEnquiry.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Mobile Number</p>
                <p className="mt-1 text-sm font-semibold text-[#2a1407]">{selectedEnquiry.phone || 'N/A'}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Email</p>
                <p className="mt-1 text-sm font-medium text-gray-800">{selectedEnquiry.email || 'N/A'}</p>
              </div>
              {selectedCreatedAt && !Number.isNaN(selectedCreatedAt.getTime()) && (
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Received On</p>
                  <p className="mt-1 text-sm text-gray-700">{selectedCreatedAt.toLocaleString()}</p>
                </div>
              )}
              {selectedMessage && (
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Message</p>
                  <p className="mt-1 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-700">
                    {selectedMessage}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              {selectedEnquiry.email && (
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-[#2a1407] hover:bg-yellow-50"
                >
                  <Mail size={15} />
                  Send Email
                </a>
              )}
              {selectedEnquiry.phone && (
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2a1407] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3e200c]"
                >
                  <Phone size={15} />
                  Call Buyer
                </a>
              )}
            </div>
          </div>
        )}
      </ModalComponent>
    </div>
    </TrialRouteGuard>
  )
}
