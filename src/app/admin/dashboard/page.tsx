'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Users, FileText, Home, ChartBar, Eye, Wallet, BadgeCheck, Tag, HatGlasses, Plus, RefreshCw, ArrowRight, Settings, MessageSquare, Lock, ShieldCheck } from 'lucide-react'
import FeatureGate from '@/components/dashboard/FeatureGate'
import TrialStatusBanner from '@/components/agent/TrialStatusBanner'
import { useAgentTrialStatus } from '@/hooks/CustomHooks/useAgentTrialStatus'
import { useDashboardHook } from './(hooks)/useDashboardHook'
import {
  ResponsiveContainer,
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'
import { getMethod } from '@/services/service'
import { appEndpoints } from '@/services/endpoints'
import formatName from '@/utils/converter/formatName'
import Link from 'next/link'
import Button from '@/components/ui/CustomComponent/Button/Button'
import {
  DashboardChartFrame,
  DashboardEmptyState,
  DashboardMetricTile,
  DashboardPanel,
  DashboardPanelHeader,
  DashboardSegmentedControl,
  DashboardSkeleton,
  DashboardStatCard,
  dashboardPageClass,
} from '@/components/dashboard/DashboardPrimitives'
import PlanUsageWidget from '@/components/dashboard/PlanUsageWidget'
import { useUserSubscription } from '@/components/Plans/hooks/useUserSubscription'

type IconComponent = React.ComponentType<{ size?: number }>

function DashboardPageSkeleton() {
  return (
    <div className={`${dashboardPageClass} -m-5`}>
      <div className="space-y-6">
        <header className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-2 lg:col-span-2">
            <DashboardSkeleton className="h-7 w-56" />
            <DashboardSkeleton className="h-4 w-80" />
          </div>
        </header>

        <section className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/30 p-4 shadow-sm text-center">
              <DashboardSkeleton className="h-3 w-28" />
              <DashboardSkeleton className="mt-3 h-8 w-20" />
              <div className="mt-4 flex justify-end">
                <DashboardSkeleton className="h-12 w-12 rounded-lg" />
              </div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/20 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <DashboardSkeleton className="h-5 w-32" />
              <DashboardSkeleton className="h-4 w-20" />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/30 p-5 shadow-sm">
                  <DashboardSkeleton className="h-3 w-24" />
                  <DashboardSkeleton className="mt-3 h-7 w-16" />
                </div>
              ))}
            </div>

            <div className="mt-4 h-60 rounded-md border border-dashed border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100/30 p-3">
              <DashboardSkeleton className="h-full w-full rounded-md bg-yellow-200/40" />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/20 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <DashboardSkeleton className="h-5 w-44" />
                <DashboardSkeleton className="h-5 w-5 rounded-full" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-xl border border-yellow-200 bg-white/70 p-3">
                    <DashboardSkeleton className="h-3 w-24" />
                    <DashboardSkeleton className="mt-2 h-6 w-16" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/20 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <DashboardSkeleton className="h-5 w-40" />
                <DashboardSkeleton className="h-5 w-5 rounded-full" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-xl border border-yellow-200 bg-white/70 p-3">
                    <DashboardSkeleton className="h-3 w-20" />
                    <DashboardSkeleton className="mt-2 h-6 w-14" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/20 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <DashboardSkeleton className="h-5 w-32" />
              <DashboardSkeleton className="h-6 w-20" />
            </div>
            <div className="mt-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-yellow-200 bg-white/70 px-3 py-3">
                  <DashboardSkeleton className="h-4 w-40" />
                  <DashboardSkeleton className="mt-2 h-3 w-64" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/20 p-6 shadow-sm">
            <DashboardSkeleton className="h-5 w-40" />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-yellow-200 bg-white/70 p-3">
                  <DashboardSkeleton className="h-3 w-24" />
                  <DashboardSkeleton className="mt-2 h-6 w-16" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const { user, setUser } = useAuth()
  const [fetchedProfilePicture, setFetchedProfilePicture] = React.useState<string>('')
  const [avatarLoadFailed, setAvatarLoadFailed] = React.useState(false)
  const router = useRouter()
  const { dashboardData, error, isLoading, handleRefresh } = useDashboardHook()
  const { activeSubscription } = useUserSubscription()

  // Wallet tab disabled for now — default to subscription view
  const [financeSelection, setFinanceSelection] = React.useState<'WALLET' | 'SUBSCRIPTION'>('SUBSCRIPTION')
  const [propertyAdSelection, setPropertyAdSelection] = React.useState<'PROPERTIES' | 'ADS'>('PROPERTIES')
  const [statusMetricSelection, setStatusMetricSelection] = React.useState<'APPROVAL' | 'STATUS'>('APPROVAL')
  const [transactionFilter, setTransactionFilter] = React.useState<'ALL' | 'CREDIT' | 'DEBIT'>('ALL')

  type DashboardRole = 'ADMIN' | 'AGENT' | 'BUYER' | string

  type RecentEnquiry = {
    id: string
    name: string
    entityType: string
    status: string
    createdAt: string
  }

  type WalletSummary = {
    balance?: number
    lifetimeCredited?: number
    lifetimeDebited?: number
    lifetimeExpired?: number
  }

  type SubscriptionSummary = {
    hasActiveSubscription?: boolean
    planName?: string
    startDate?: string
    endDate?: string
    daysRemaining?: number
    status?: string
  }

  type WalletTransaction = {
    id: string
    type?: 'CREDIT' | 'DEBIT' | string
    source?: string
    amount?: number
    balanceAfter?: number
    description?: string
    createdAt?: string
  }

  type AgentDashboard = {
    propertyStats?: {
      total?: number
      active?: number
      sold?: number
      rented?: number
      byApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
      byStatus?: { available?: number; rented?: number; sold?: number; withdrawn?: number }
      byListingType?: { sale?: number; rent?: number; lease?: number }
    }
    adStats?: {
      total?: number
      active?: number
      sold?: number
      byApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
      byStatus?: { available?: number; reserved?: number; sold?: number }
    }
    engagementStats?: { totalViews?: number; totalFavorites?: number; totalContacts?: number; totalClicks?: number }
    enquiryStats?: { total?: number; newLast7Days?: number }
    // legacy/compat (if backend response is flattened)
    propertyStatsByApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
    adStatsByApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
    propertyStatsByListingType?: { sale?: number; rent?: number; lease?: number }
    recentEnquiries?: RecentEnquiry[]

    recentTransactions?: WalletTransaction[]

    wallet?: WalletSummary
    subscription?: SubscriptionSummary
  }

  // admin dashboard types
  type AdminDashboard = {
    adStats?: {
      total?: number
      byApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
      byStatus?: { available?: number; reserved?: number; sold?: number }
    }
    engagementStats?: { totalAdViews?: number; totalPropertyViews?: number; totalEnquiries?: number; totalFavorites?: number }
    moderationStats?: {
      adApprovalsTotal?: number
      adReportsPending?: number
      highSeverityReports?: number
      propertyApprovalsTotal?: number
      propertyReportsPending?: number
    }
    propertyStats?: {
      total?: number
      published?: number
      draft?: number
      byApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
      byStatus?: { available?: number; rented?: number; sold?: number; withdrawn?: number }
    }
    recentActivities?: unknown[]
    recentUsers?: Array<{
      id: string
      firstName?: string
      lastName?: string
      avatarUrl?: string
      email?: string
      roles?: []
      createdAt?: string
    }>
    recentPayments?: Array<{
      id?: string
      orderNumber?: string
      purpose?: string
      status?: string
      amount?: number
      createdAt?: string
    }>
    revenueStats?: {
      totalRevenue?: number
      revenueLast30Days?: number
      totalOrders?: number
      completedOrders?: number
      byPurpose?: {
        subscription?: number
        wallet?: number
        boost?: number
        topListing?: number
      }
    }
    // Some backends may expose this as recentAgents; treat it similarly.
    recentAgents?: Array<{
      id: string
      firstName?: string
      lastName?: string
      avatarUrl?: string
      email?: string
      roles?: []
      createdAt?: string
    }>
    userStats?: {
      total?: number
      newLast7Days?: number
      newLast30Days?: number
      kycVerified?: number
      kycPending?: number
      byRole?: { admins?: number; agents?: number; buyers?: number }
    }
    subscriptionStats?: {
      activeSubscriptions?: number
      expiringSoon?: number
    }
    propertyStatsByApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
    adStatsByApprovalStatus?: { approved?: number; underReview?: number; rejected?: number }
  }

  type BuyerDashboard = {
    enquiryStats?: { total?: number; closedCount?: number; newCount?: number; respondedCount?: number }
    quickStats?: {
      savedSearches?: number
      enquiriesSent?: number
      favoriteAds?: number
      favoriteProperties?: number
      propertiesViewed?: number
    }
    recentFavorites?: {
      total?: number
    }
    recentViews?: {
      total?: number
    }

    wallet?: WalletSummary
  }

  type DashboardPayload = {
    userRole?: DashboardRole
    agent?: AgentDashboard
    buyer?: BuyerDashboard
    admin?: AdminDashboard
  } | null

  const payload = (dashboardData ?? null) as DashboardPayload
  const role = payload?.userRole ? String(payload.userRole).toUpperCase() : undefined
  const agent = payload?.agent
  const buyer = payload?.buyer
  const admin = payload?.admin

  const {
    trialData,
    isLoading: trialLoading,
    isFeatureRestricted,
  } = useAgentTrialStatus(role === 'AGENT', agent)

  const TRIAL_LOCK_MESSAGE = 'Your 15-day free trial has expired. This feature is currently locked.'

  // Wallet — commented out for now; keep for when wallet tab is re-enabled
  // const walletSummary = role === 'AGENT' ? agent?.wallet : role === 'BUYER' ? buyer?.wallet : undefined
  const subscriptionSummary = role === 'AGENT' ? agent?.subscription : undefined
  const hasSubscriptionData = role === 'AGENT' ? !!subscriptionSummary : role === 'ADMIN' ? !!admin?.subscriptionStats : false
  const isSubscriptionActive = Boolean(
    subscriptionSummary?.hasActiveSubscription || activeSubscription?.isActive
  )
  const isSidebarExpanded = role === 'AGENT' && !isSubscriptionActive
  const showSubscriptionPanel =
    role === 'ADMIN' || (role === 'AGENT' && isSubscriptionActive)

  // const effectiveFinanceSelection: 'WALLET' | 'SUBSCRIPTION' =
  //   role === 'AGENT' ? financeSelection : role === 'BUYER' ? 'WALLET' : 'SUBSCRIPTION'
  const effectiveFinanceSelection: 'WALLET' | 'SUBSCRIPTION' = 'SUBSCRIPTION'

  const selectedApprovalStatus =
    propertyAdSelection === 'ADS'
      ? role === 'AGENT'
        ? agent?.adStats?.byApprovalStatus ?? agent?.adStatsByApprovalStatus
        : admin?.adStats?.byApprovalStatus ?? admin?.adStatsByApprovalStatus
      : role === 'AGENT'
      ? agent?.propertyStats?.byApprovalStatus ?? agent?.propertyStatsByApprovalStatus
      : admin?.propertyStats?.byApprovalStatus ?? admin?.propertyStatsByApprovalStatus

  const selectedByStatus =
    propertyAdSelection === 'ADS'
      ? role === 'AGENT'
        ? agent?.adStats?.byStatus
        : admin?.adStats?.byStatus
      : role === 'AGENT'
      ? agent?.propertyStats?.byStatus
      : admin?.propertyStats?.byStatus

  const hasByStatusSupport = role === 'AGENT' || role === 'ADMIN' ? !!selectedByStatus : false

  const approvalStatusTiles =
    role === 'AGENT' || role === 'ADMIN'
      ? [
          { label: 'Approved', value: selectedApprovalStatus?.approved ?? 0 },
          { label: 'Under Review', value: selectedApprovalStatus?.underReview ?? 0 },
          { label: 'Rejected', value: selectedApprovalStatus?.rejected ?? 0 },
        ]
      : []

  const byStatusTiles =
    role === 'AGENT' || role === 'ADMIN'
      ? propertyAdSelection === 'ADS'
        ? [
            { label: 'Available', value: (selectedByStatus as { available?: number } | undefined)?.available ?? 0 },
            { label: 'Reserved', value: (selectedByStatus as { reserved?: number } | undefined)?.reserved ?? 0 },
            { label: 'Sold', value: (selectedByStatus as { sold?: number } | undefined)?.sold ?? 0 },
          ]
        : [
            { label: 'Available', value: (selectedByStatus as { available?: number } | undefined)?.available ?? 0 },
            { label: 'Rented', value: (selectedByStatus as { rented?: number } | undefined)?.rented ?? 0 },
            { label: 'Sold', value: (selectedByStatus as { sold?: number } | undefined)?.sold ?? 0 },
            { label: 'Withdrawn', value: (selectedByStatus as { withdrawn?: number } | undefined)?.withdrawn ?? 0 },
          ]
      : []

  const propertyAdsStatusTiles = statusMetricSelection === 'STATUS' && hasByStatusSupport ? byStatusTiles : approvalStatusTiles

  const financeTiles =
    // Wallet tiles — commented out for now
    // effectiveFinanceSelection === 'WALLET'
    //   ? [
    //       { label: 'Balance', value: walletSummary?.balance ?? 0 },
    //       { label: 'Credited', value: walletSummary?.lifetimeCredited ?? 0 },
    //       { label: 'Debited', value: walletSummary?.lifetimeDebited ?? 0 },
    //       { label: 'Expired', value: walletSummary?.lifetimeExpired ?? 0 },
    //     ]
    //   :
    role === 'AGENT' && isSubscriptionActive
      ? [
          {
            label: 'Plan',
            value:
              subscriptionSummary?.planName ??
              activeSubscription?.plan?.name ??
              (isSubscriptionActive ? '-' : 'No active plan'),
          },
          {
            label: 'Status',
            value:
              subscriptionSummary?.status ??
              activeSubscription?.status ??
              (isSubscriptionActive ? 'active' : 'inactive'),
          },
          { label: 'Days Left', value: subscriptionSummary?.daysRemaining ?? 0 },
          {
            label: 'Ends',
            value: subscriptionSummary?.endDate
              ? new Date(subscriptionSummary.endDate).toLocaleDateString()
              : activeSubscription?.endDate
                ? new Date(activeSubscription.endDate).toLocaleDateString()
                : '-',
          },
        ]
      : role === 'ADMIN'
        ? [
            { label: 'Active', value: admin?.subscriptionStats?.activeSubscriptions ?? 0 },
            { label: 'Expiring Soon', value: admin?.subscriptionStats?.expiringSoon ?? 0 },
          ]
        : []

  const title =
    role === 'ADMIN'
      ? `Welcome Back, ${formatName(user?.firstName) + ' ' + formatName(user?.lastName) || 'Admin Dashboard'}`
      : role === 'AGENT'
      ? `Welcome Back, ${formatName(user?.firstName) + ' ' + formatName(user?.lastName) || 'Agent Dashboard'}`
      : role === 'BUYER'
      ? `Welcome Back, ${formatName(user?.firstName) + ' ' + formatName(user?.lastName)}`
      : 'Dashboard'

  // stats
  const stats =
    role === 'AGENT'
      ? [
          {
            label: 'Total Properties',
            value: agent?.propertyStats?.total ?? 0,
            Icon: FileText,
            href: '/properties/list',
            locked: isFeatureRestricted(['my_properties', 'properties_list', 'property_management', 'properties']),
          },
          {
            label: 'Total Ads',
            value: agent?.adStats?.total ?? 0,
            Icon: Home,
            href: '/ads/list',
            locked: isFeatureRestricted(['my_ads', 'ads_list', 'ad_management', 'ads']),
          },
          {
            label: 'Total Enquiries',
            value: agent?.enquiryStats?.total ?? 0,
            Icon: Users,
            href: '/admin/dashboard/property-enquiry',
            locked: isFeatureRestricted(['property_enquiries', 'enquiries', 'leads']),
          },
          { label: 'Total Views', value: agent?.engagementStats?.totalViews ?? 0, Icon: Eye, locked: false },
        ]
      : role === 'BUYER'
      ? [
          { label: 'Saved Searches', value: buyer?.quickStats?.savedSearches ?? 0, Icon: FileText },
          { label: 'Favorites Properties', value: buyer?.quickStats?.favoriteProperties ?? 0, Icon: Home },
          { label: 'Favorites Ads', value: buyer?.quickStats?.favoriteAds ?? 0, Icon: Users },
          { label: 'Enquiries Sent', value: buyer?.quickStats?.enquiriesSent ?? 0, Icon: ChartBar },
        ]
      : role === 'ADMIN'
      ? [
          { label: 'Total Users', value: admin?.userStats?.total ?? 0, Icon: Users },
          { label: 'Total Properties', value: admin?.propertyStats?.total ?? 0, Icon: FileText },
          { label: 'Total Ads', value: admin?.adStats?.total ?? 0, Icon: Tag },
          { label: 'Total Agents', value: admin?.userStats?.byRole?.agents ?? 0, Icon: HatGlasses },
        ]
      : [
          { label: 'Total Properties', value: 0, Icon: FileText },
          { label: 'Active Properties', value: 0, Icon: Home },
          { label: 'Total Enquiries', value: 0, Icon: Users },
          { label: 'Total Views', value: 0, Icon: ChartBar },
        ]

  const getStringField = (value: unknown, keys: string[]) => {
    if (!value || typeof value !== 'object') return undefined
    const record = value as Record<string, unknown>
    for (const key of keys) {
      const v = record[key]
      if (typeof v === 'string' && v.trim()) return v
    }
    return undefined
  }

  const getDateField = (value: unknown, keys: string[]) => {
    const raw = getStringField(value, keys)
    if (!raw) return undefined
    const d = new Date(raw)
    return Number.isNaN(d.getTime()) ? undefined : d
  }

  const recentItems =
    role === 'AGENT'
      ? (agent?.recentEnquiries ?? []).map(item => {
          const date = item.createdAt ? new Date(item.createdAt) : null
          return {
            id: item.id,
            title: item.name,
            meta: `${item.entityType} • ${item.status}${date ? ` • ${date.toLocaleDateString()}` : ''}`,
          }
        })
      : role === 'BUYER'
      ? [
          {
            id: 'buyer-favorites',
            title: 'Favorites',
            meta: `Total: ${buyer?.recentFavorites?.total ?? 0}`,
          },
          {
            id: 'buyer-views',
            title: 'Views',
            meta: `Total: ${buyer?.recentViews?.total ?? 0}`,
          },
          {
            id: 'buyer-enquiries',
            title: 'Enquiries',
            meta: `Total: ${buyer?.enquiryStats?.total ?? 0} • New: ${buyer?.enquiryStats?.newCount ?? 0} • Responded: ${
              buyer?.enquiryStats?.respondedCount ?? 0
            }`,
          },
        ]
      : []

  const getRoleLabel = (roles?: string[] | string): string => {
    const roleArray = Array.isArray(roles) ? roles : [roles]

    if (roleArray.length >= 3) return 'ADMIN'
    if (roleArray.length >= 2) return 'AGENT'
    if (roleArray.length > 0) return 'BUYER'
    return 'BUYER'
  }

  const isBuyerOrAgent = (roles?: string[] | string) => {
    const roleArray = Array.isArray(roles) ? roles : roles ? [roles] : []
    return roleArray.length > 0 && roleArray.length < 3
  }
  const adminRecentUsers =
    role === 'ADMIN'
      ? (() => {
          const candidates = (admin?.recentAgents ?? admin?.recentUsers ?? []).slice(0, 10)

          // Include BUYER + AGENT, exclude ADMIN
          const buyerAndAgents = candidates.filter(u => isBuyerOrAgent(u.roles))

          const rows = buyerAndAgents.map((u, index) => {
            const firstName = (u.firstName ?? '').trim()
            const lastName = (u.lastName ?? '').trim()
            const fullName = `${firstName} ${lastName}`.trim()
            const email = (u.email ?? '').trim()

            const roleLabel = getRoleLabel(u.roles)
            const createdAt = u.createdAt ? new Date(u.createdAt) : null

            const initials = `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.trim() || email?.[0]?.toUpperCase() || 'U'

            return {
              id: u.id ?? `${index}`,
              fullName: fullName || 'User',
              email,
              roleLabel,
              createdAt,
              avatarUrl: (u as { avatarUrl?: string }).avatarUrl,
              initials,
            }
          })

          return rows
        })()
      : []

  const graphStats =
    role === 'AGENT'
      ? [
          { name: 'properties sold', value: agent?.propertyStats?.sold ?? 0 },
          { name: 'properties rented', value: agent?.propertyStats?.rented ?? 0 },
          { name: 'properties active', value: agent?.propertyStats?.active ?? 0 },
          { name: 'ads sold', value: agent?.adStats?.sold ?? 0 },
          { name: 'ads active', value: agent?.adStats?.active ?? 0 },
        ]
      : role === 'BUYER'
      ? [
          { name: 'Total', value: buyer?.enquiryStats?.total ?? 0 },
          { name: 'New Count', value: buyer?.enquiryStats?.newCount ?? 0 },
          { name: 'Closed Count', value: buyer?.enquiryStats?.closedCount ?? 0 },
          { name: 'Responded Count', value: buyer?.enquiryStats?.respondedCount ?? 0 },
        ]
      : role === 'ADMIN'
      ? [
          { name: 'Buyers', value: admin?.userStats?.byRole?.buyers ?? 0 },
          { name: 'Agents', value: admin?.userStats?.byRole?.agents ?? 0 },
          { name: 'KYC Verified', value: admin?.userStats?.kycVerified ?? 0 },
          { name: 'KYC Pending', value: admin?.userStats?.kycPending ?? 0 },
        ]
      : []

  const agentBarData = (() => {
    if (role !== 'AGENT') return []

    if (propertyAdSelection === 'PROPERTIES') {
      const listingType = agent?.propertyStats?.byListingType ?? agent?.propertyStatsByListingType
      return [
        { name: 'Sale', value: listingType?.sale ?? 0 },
        { name: 'Rent', value: listingType?.rent ?? 0 },
        { name: 'Lease', value: listingType?.lease ?? 0 },
      ]
    }

    const approval = selectedApprovalStatus
    return [
      { name: 'Approved', value: approval?.approved ?? 0 },
      { name: 'Under Review', value: approval?.underReview ?? 0 },
      { name: 'Rejected', value: approval?.rejected ?? 0 },
    ]
  })()

  const recentTransactions = (role === 'AGENT' ? agent?.recentTransactions ?? [] : [])
    .map(t => {
      const date = t.createdAt ? new Date(t.createdAt) : null
      return {
        id: t.id,
        type: t.type ?? '-',
        source: t.source ?? '',
        amount: typeof t.amount === 'number' ? t.amount : 0,
        balanceAfter: typeof t.balanceAfter === 'number' ? t.balanceAfter : undefined,
        description: t.description ?? '',
        createdAtLabel: date ? date.toLocaleString() : '',
      }
    })
    .filter(t => {
      if (transactionFilter === 'ALL') return true
      return t.type === transactionFilter
    })

  const buyerPieData = [
    { name: 'Total', value: buyer?.enquiryStats?.total ?? 0 },
    { name: 'New Count', value: buyer?.enquiryStats?.newCount ?? 0 },
    { name: 'Closed Count', value: buyer?.enquiryStats?.closedCount ?? 0 },
    { name: 'Responded Count', value: buyer?.enquiryStats?.respondedCount ?? 0 },
  ].filter(d => typeof d.value === 'number')

  const adminGraphData = [
    { name: 'Users', value: admin?.userStats?.total ?? 0 },
    { name: 'Agents', value: admin?.userStats?.byRole?.agents ?? 0 },
    { name: 'Properties', value: admin?.propertyStats?.total ?? 0 },
    { name: 'Activity', value: admin?.recentActivities?.length ?? 0 },
  ]

  const adminRolePieData =
    role === 'ADMIN'
      ? [
          { name: 'Admins', value: admin?.userStats?.byRole?.admins ?? 0 },
          { name: 'Agents', value: admin?.userStats?.byRole?.agents ?? 0 },
          { name: 'Buyers', value: admin?.userStats?.byRole?.buyers ?? 0 },
        ].filter(d => typeof d.value === 'number' && d.value > 0)
      : []

  const engagementMetrics =
    role === 'AGENT'
      ? [
          { label: 'Views', value: agent?.engagementStats?.totalViews ?? 0 },
          { label: 'Favorites', value: agent?.engagementStats?.totalFavorites ?? 0 },
          { label: 'Contacts', value: agent?.engagementStats?.totalContacts ?? 0 },
          { label: 'Clicks', value: agent?.engagementStats?.totalClicks ?? 0 },
        ]
      : role === 'ADMIN'
      ? [
          { label: 'Total Ad Views', value: admin?.engagementStats?.totalAdViews ?? 0 },
          { label: 'Total Enquiries', value: admin?.engagementStats?.totalEnquiries ?? 0 },
          { label: 'Total Favorites', value: admin?.engagementStats?.totalFavorites ?? 0 },
          { label: 'Total Property Views', value: admin?.engagementStats?.totalPropertyViews ?? 0 },
        ]
      : []

  const moderationTiles =
    role === 'ADMIN'
      ? [
          { label: 'Property Approvals', value: admin?.moderationStats?.propertyApprovalsTotal ?? 0 },
          { label: 'Ad Approvals', value: admin?.moderationStats?.adApprovalsTotal ?? 0 },
          { label: 'Property Reports Pending', value: admin?.moderationStats?.propertyReportsPending ?? 0 },
          { label: 'Ad Reports Pending', value: admin?.moderationStats?.adReportsPending ?? 0 },
          { label: 'High Severity Reports', value: admin?.moderationStats?.highSeverityReports ?? 0 },
        ]
      : []

  const hasModerationData = moderationTiles.some(t => (typeof t.value === 'number' ? t.value : 0) > 0)

  const adminRecentPayments = role === 'ADMIN' ? admin?.recentPayments ?? [] : []

  const adminRevenueStats = role === 'ADMIN' ? admin?.revenueStats : undefined
  const revenueTiles =
    role === 'ADMIN'
      ? [
          { label: 'Total Revenue', value: adminRevenueStats?.totalRevenue ?? 0 },
          { label: 'Revenue (Last 30 Days)', value: adminRevenueStats?.revenueLast30Days ?? 0 },
          { label: 'Total Orders', value: adminRevenueStats?.totalOrders ?? 0 },
          { label: 'Completed Orders', value: adminRevenueStats?.completedOrders ?? 0 },
        ]
      : []

  const revenueByPurpose = adminRevenueStats?.byPurpose
  const revenuePurposeRows =
    role === 'ADMIN'
      ? [
          { label: 'Subscription', value: revenueByPurpose?.subscription ?? 0 },
          { label: 'Wallet', value: revenueByPurpose?.wallet ?? 0 },
          { label: 'Boost', value: revenueByPurpose?.boost ?? 0 },
          { label: 'Top Listing', value: revenueByPurpose?.topListing ?? 0 },
        ]
      : []

  const userProfileImage =
    (typeof user?.profilePicture === 'string' && user.profilePicture.trim()) ||
    (typeof user?.avatarUrl === 'string' && user.avatarUrl.trim()) ||
    (typeof user?.profileImage === 'string' && user.profileImage.trim()) ||
    ''

  const agentProfileImage = !avatarLoadFailed ? userProfileImage || fetchedProfilePicture : ''

  React.useEffect(() => {
    let active = true
    if (role !== 'AGENT' || userProfileImage) return

    getMethod<Record<string, any>>(appEndpoints.getUserProfile)
      .then(res => {
        if (!active || res.error || !res.data) return
        const pic =
          (typeof res.data.profilePicture === 'string' && res.data.profilePicture.trim()) ||
          (typeof res.data.avatarUrl === 'string' && res.data.avatarUrl.trim()) ||
          (typeof res.data.profileImage === 'string' && res.data.profileImage.trim()) ||
          ''
        if (pic) {
          setFetchedProfilePicture(pic)
          setAvatarLoadFailed(false)
          if (user) {
            void setUser({ ...user, profilePicture: pic })
          }
        }
      })
      .catch(() => {
        // Ignore profile image fetch error; fallback to initials
      })

    return () => {
      active = false
    }
  }, [role, setUser, user, userProfileImage])

  const agentInitials = `${String(user?.firstName || '')
    .trim()
    .charAt(0)}${String(user?.lastName || '')
    .trim()
    .charAt(0)}`.toUpperCase() || 'AG'

  const shouldShowPageSkeleton = isLoading && !payload && !error

  if (shouldShowPageSkeleton) return <DashboardPageSkeleton />

  return (
    <div className={`${dashboardPageClass} -m-5`}>
      <header className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-2xl border border-yellow-200 bg-gradient-to-br from-white via-white to-yellow-50/40 p-5 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {role === 'AGENT' && (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-yellow-300 bg-yellow-100 shadow-sm">
                  {agentProfileImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={agentProfileImage}
                      alt={title}
                      onError={() => setAvatarLoadFailed(true)}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full text-lg font-extrabold text-[#2a1407]">
                      {agentInitials}
                    </div>
                  )}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-[#2a1407] sm:text-2xl">{title}</h1>
                  {role === 'AGENT' && (
                    <span className="inline-flex items-center rounded-full border border-yellow-300 bg-yellow-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#2a1407]">
                      Agent
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-gray-600">
                  {role === 'AGENT'
                    ? 'Manage your properties, ads, and buyer enquiries in one place'
                    : 'Overview of system activity and recent events'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#2a1407] shadow-sm transition hover:bg-yellow-50 disabled:opacity-60"
            >
              <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
              <span>{isLoading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>

          {role === 'ADMIN' && (
            <Link href="/admin/dashboard/newsletters" className="mt-3 inline-block">
              <button type="button" className="text-sm font-medium text-[#2a1407] hover:underline">
                NewsLetters
              </button>
            </Link>
          )}

          {role === 'AGENT' && (
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-yellow-200/80 bg-yellow-50/50 px-3.5 py-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">KYC Status</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#2a1407]">
                  <ShieldCheck size={14} className="text-yellow-700" />
                  {user?.isKycVerified ? 'Verified' : 'Pending'}
                </p>
              </div>
              <div className="rounded-xl border border-yellow-200/80 bg-yellow-50/50 px-3.5 py-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">Wallet Balance</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#2a1407]">
                  <Wallet size={14} className="text-yellow-700" />
                  ₹{(agent?.wallet?.balance ?? 0).toLocaleString()}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-yellow-200/80 bg-yellow-50/50 px-3.5 py-2.5 sm:col-span-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">New Enquiries (7d)</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#2a1407]">
                  <MessageSquare size={14} className="text-yellow-700" />
                  {(agent?.enquiryStats?.newLast7Days ?? 0).toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {role === 'AGENT' && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-yellow-100 pt-4">
              {isFeatureRestricted(['property_registration', 'properties_registration', 'post_property', 'create_property']) ? (
                <button
                  type="button"
                  disabled
                  title={TRIAL_LOCK_MESSAGE}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-500 opacity-70"
                >
                  <Lock size={13} />
                  Post Property
                </button>
              ) : (
                <Link
                  href="/properties-registration"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2a1407] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3e200c]"
                >
                  <Plus size={14} />
                  Post Property
                </Link>
              )}

              {isFeatureRestricted(['ads_creation', 'create_ad', 'add_ad', 'service_ads']) ? (
                <button
                  type="button"
                  disabled
                  title={TRIAL_LOCK_MESSAGE}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-500 opacity-70"
                >
                  <Lock size={13} />
                  Add Service Ad
                </button>
              ) : (
                <Link
                  href="/ads"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-300 bg-yellow-100 px-3.5 py-2 text-xs font-semibold text-[#2a1407] shadow-sm transition hover:bg-yellow-200/70"
                >
                  <Plus size={14} />
                  Add Service Ad
                </Link>
              )}

              {isFeatureRestricted(['my_properties', 'properties_list', 'property_management']) ? (
                <button
                  type="button"
                  disabled
                  title={TRIAL_LOCK_MESSAGE}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-500 opacity-70"
                >
                  <Lock size={13} />
                  My Properties
                </button>
              ) : (
                <Link
                  href="/properties/list"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#2a1407] transition hover:bg-yellow-50"
                >
                  <Home size={14} />
                  My Properties
                </Link>
              )}

              {isFeatureRestricted(['my_ads', 'ads_list', 'ad_management']) ? (
                <button
                  type="button"
                  disabled
                  title={TRIAL_LOCK_MESSAGE}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-500 opacity-70"
                >
                  <Lock size={13} />
                  My Ads
                </button>
              ) : (
                <Link
                  href="/ads/list"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#2a1407] transition hover:bg-yellow-50"
                >
                  <Tag size={14} />
                  My Ads
                </Link>
              )}

              {isFeatureRestricted(['property_enquiries', 'enquiries', 'leads']) ? (
                <button
                  type="button"
                  disabled
                  title={TRIAL_LOCK_MESSAGE}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-500 opacity-70"
                >
                  <Lock size={13} />
                  Property Enquiries
                </button>
              ) : (
                <Link
                  href="/admin/dashboard/property-enquiry"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#2a1407] transition hover:bg-yellow-50"
                >
                  <MessageSquare size={14} />
                  Property Enquiries
                </Link>
              )}

              {user?.id && (
                <Link
                  href={`/profile/${user.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#2a1407] transition hover:bg-yellow-50"
                >
                  <Settings size={14} />
                  Account Settings
                </Link>
              )}
            </div>
          )}
        </div>
        {(role === 'AGENT' || role === 'ADMIN') && <PlanUsageWidget subscription={activeSubscription} />}
      </header>

      {role === 'AGENT' && <TrialStatusBanner trialData={trialData} isLoading={trialLoading} />}

        {isLoading && payload ? (
          <div className="rounded-2xl border border-yellow-200 bg-white p-4 text-sm text-gray-700">Refreshing dashboard…</div>
        ) : null}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-white p-4 text-sm text-red-700">
            Failed to load dashboard.
            <button type="button" onClick={handleRefresh} className="ml-2 underline">
              Retry
            </button>
          </div>
        )}

        <section className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {stats.map(s => {
            const href = 'href' in s ? (s as { href?: string }).href : undefined
            const locked = 'locked' in s ? Boolean((s as { locked?: boolean }).locked) : false
            const Icon = s.Icon

            const cardContent =
              role === 'AGENT' ? (
                <div className="flex items-center justify-between rounded-xl border border-yellow-200 bg-gradient-to-br from-white to-yellow-50/40 p-4 shadow-sm transition hover:border-yellow-300 sm:p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{s.label}</p>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#2a1407] sm:text-3xl">
                      {typeof s.value === 'number' ? s.value.toLocaleString() : s.value}
                    </h2>
                    {href && !locked && (
                      <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-yellow-800">
                        View details <ArrowRight size={11} />
                      </p>
                    )}
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow-200 bg-yellow-100 text-[#2a1407]">
                    <Icon size={20} />
                  </div>
                </div>
              ) : (
                <DashboardStatCard label={s.label} value={s.value} Icon={s.Icon} />
              )

            if (locked) {
              return (
                <FeatureGate
                  key={s.label}
                  locked
                  title="Locked"
                  description={TRIAL_LOCK_MESSAGE}
                  showUpgradeButton={false}
                >
                  {cardContent}
                </FeatureGate>
              )
            }
            return href ? (
              <Link key={s.label} href={href} className="block rounded-xl transition hover:-translate-y-0.5 hover:shadow-md">
                {cardContent}
              </Link>
            ) : (
              <div key={s.label}>{cardContent}</div>
            )
          })}
        </section>

        {role === 'AGENT' ? (
          <>
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
              {/* LEFT COLUMN: Recent Enquiries + Engagement Metrics */}
              <div className="flex flex-col gap-6 lg:col-span-2">
                <FeatureGate
                  locked={isFeatureRestricted(['recent_enquiries', 'enquiries', 'leads'])}
                  title="Recent Enquiries Locked"
                  description={TRIAL_LOCK_MESSAGE}
                  showUpgradeButton={false}
                >
                  <DashboardPanel variant="chart">
                    <DashboardPanelHeader
                      title="Recent Enquiries"
                      icon={MessageSquare}
                      action={
                        <Link
                          href="/admin/dashboard/property-enquiry"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2a1407] hover:underline"
                        >
                          View All <ArrowRight size={13} />
                        </Link>
                      }
                    />

                    {recentItems.length === 0 ? (
                      <DashboardEmptyState>No recent enquiries yet.</DashboardEmptyState>
                    ) : (
                      <ul className="mt-2 divide-y divide-yellow-100 rounded-xl border border-yellow-200 bg-white/70">
                        {recentItems.map(item => (
                          <li key={item.id}>
                            <Link
                              href="/admin/dashboard/property-enquiry"
                              className="flex items-center justify-between gap-3 px-3.5 py-3 transition hover:bg-yellow-50"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-100 text-xs font-bold text-[#2a1407]">
                                  {(item.title || 'E').trim().charAt(0).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#2a1407]">{item.title}</p>
                                  <p className="mt-0.5 truncate text-xs text-gray-600">{item.meta}</p>
                                </div>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#2a1407]">
                                View <ArrowRight size={12} />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </DashboardPanel>
                </FeatureGate>

                <FeatureGate
                  locked={isFeatureRestricted(['engagement_metrics', 'analytics'])}
                  title="Engagement Metrics Locked"
                  description={TRIAL_LOCK_MESSAGE}
                  showUpgradeButton={false}
                  className="flex-1"
                >
                  <DashboardPanel variant="chart" className="h-full">
                    <DashboardPanelHeader title="Engagement Metrics" />
                    {engagementMetrics.length === 0 ? (
                      <DashboardEmptyState>No metrics available.</DashboardEmptyState>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {engagementMetrics.map(metric => (
                          <DashboardMetricTile key={metric.label} label={metric.label} value={metric.value} />
                        ))}
                      </div>
                    )}
                  </DashboardPanel>
                </FeatureGate>
              </div>

              {/* RIGHT COLUMN: Properties & Ads Status (Full height alongside both left panels) */}
              <aside className="flex flex-col gap-6 lg:min-h-full">
                <DashboardPanel variant="chart" className="flex flex-1 flex-col">
                  <DashboardPanelHeader
                    title="Properties & Ads Status"
                    icon={propertyAdSelection === 'PROPERTIES' ? Home : Tag}
                  />
                  <div className="mt-4 space-y-3">
                    <DashboardSegmentedControl
                      value={propertyAdSelection}
                      onChange={setPropertyAdSelection}
                      options={[
                        { value: 'PROPERTIES', label: 'Properties' },
                        { value: 'ADS', label: 'Ads' },
                      ]}
                    />
                    {!isSidebarExpanded ? (
                      <DashboardSegmentedControl
                        value={statusMetricSelection}
                        onChange={setStatusMetricSelection}
                        options={[
                          { value: 'APPROVAL', label: 'Approval' },
                          { value: 'STATUS', label: 'Status', disabled: !hasByStatusSupport },
                        ]}
                      />
                    ) : null}
                  </div>

                  {isSidebarExpanded ? (
                    <div className="mt-4 flex flex-1 flex-col gap-6">
                      <div>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Approval</p>
                        {approvalStatusTiles.length === 0 ? (
                          <DashboardEmptyState>No approval data available.</DashboardEmptyState>
                        ) : (
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                            {approvalStatusTiles.map(tile => (
                              <div
                                key={tile.label}
                                className="flex min-h-[5.5rem] flex-col justify-center rounded-xl border border-yellow-100 bg-white/70 p-4"
                              >
                                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{tile.label}</div>
                                <div className="mt-2 text-2xl font-bold text-[#2a1407] sm:text-3xl">
                                  {typeof tile.value === 'number' ? tile.value.toLocaleString() : tile.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {hasByStatusSupport && byStatusTiles.length > 0 ? (
                        <div className="flex flex-1 flex-col">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Status</p>
                          <div
                            className={
                              'grid flex-1 gap-3 ' +
                              (byStatusTiles.length === 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3')
                            }
                          >
                            {byStatusTiles.map(tile => (
                              <div
                                key={tile.label}
                                className="flex min-h-[5.5rem] flex-col justify-center rounded-xl border border-yellow-100 bg-white/70 p-4"
                              >
                                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{tile.label}</div>
                                <div className="mt-2 text-2xl font-bold text-[#2a1407] sm:text-3xl">
                                  {typeof tile.value === 'number' ? tile.value.toLocaleString() : tile.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : propertyAdsStatusTiles.length === 0 ? (
                    <DashboardEmptyState>No data available.</DashboardEmptyState>
                  ) : (
                    <div className={'mt-4 grid gap-3 ' + (propertyAdsStatusTiles.length === 4 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3')}>
                      {propertyAdsStatusTiles.map(tile => (
                        <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                      ))}
                    </div>
                  )}
                </DashboardPanel>

                {showSubscriptionPanel ? (
                  <DashboardPanel variant="chart">
                    <DashboardPanelHeader title="Subscription" icon={BadgeCheck} />
                    {financeTiles.length === 0 ? (
                      <DashboardEmptyState>No subscription data available.</DashboardEmptyState>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {financeTiles.map(tile => (
                          <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                        ))}
                      </div>
                    )}
                  </DashboardPanel>
                ) : null}
              </aside>
            </section>

            {/* BOTTOM SECTION: Activity Feed (Full Width) */}
            <FeatureGate
              locked={isFeatureRestricted(['activity_feed', 'analytics', 'dashboard_analytics'])}
              title="Activity Feed Locked"
              description={TRIAL_LOCK_MESSAGE}
              showUpgradeButton={false}
            >
              <DashboardPanel className="w-full overflow-x-auto">
                <DashboardPanelHeader title="Activity Feed" subtitle="Last 7 days" className="mb-4" />

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {graphStats.map(stat => (
                    <DashboardMetricTile key={stat.name} label={stat.name} value={stat.value} />
                  ))}
                </div>

                <DashboardChartFrame>
                  <div className="h-full text-[#2a1407]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={agentBarData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#b45309" stopOpacity={1} />
                            <stop offset="100%" stopColor="#2a1407" stopOpacity={0.8} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                        <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                        <Tooltip
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                          cursor={{ fill: '#f3f4f6' }}
                        />
                        <Bar dataKey="value" fill="url(#barGradient)" radius={[6, 6, 0, 0]} barSize={40} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </DashboardChartFrame>
              </DashboardPanel>
            </FeatureGate>
          </>
        ) : (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          <FeatureGate
            locked={role === 'AGENT' && isFeatureRestricted(['activity_feed', 'analytics', 'dashboard_analytics'])}
            title="Activity Feed Locked"
            description={TRIAL_LOCK_MESSAGE}
            showUpgradeButton={false}
            className="lg:col-span-2"
          >
          <DashboardPanel className="h-full overflow-x-auto">
            <DashboardPanelHeader title="Activity Feed" subtitle="Last 7 days" className="mb-4" />

            <div className={'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 ' + (role === 'ADMIN' ? 'xl:grid-cols-4' : 'lg:grid-cols-3')}>
              {graphStats.map(stat => (
                <DashboardMetricTile key={stat.name} label={stat.name} value={stat.value} />
              ))}
            </div>

            <DashboardChartFrame>
              {role === 'AGENT' ? (
                <div className="h-full text-[#2a1407]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReBarChart data={agentBarData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#b45309" stopOpacity={1} />
                          <stop offset="100%" stopColor="#2a1407" stopOpacity={0.8} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                      <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                        cursor={{ fill: '#f3f4f6' }}
                      />
                      <Bar dataKey="value" fill="url(#barGradient)" radius={[6, 6, 0, 0]} barSize={40} />
                    </ReBarChart>
                  </ResponsiveContainer>
                </div>
              ) : role === 'BUYER' ? (
                <div className="h-full text-[#2a1407]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                      <Pie
                        data={buyerPieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        stroke="none"
                      >
                        {buyerPieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={['#2a1407', '#b45309', '#d97706', '#fbbf24'][index % 4]} />
                        ))}
                      </Pie>
                    </RePieChart>
                  </ResponsiveContainer>
                </div>
              ) : role === 'ADMIN' ? (
                <div className="h-full text-[#2a1407]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={adminGraphData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="lineMobile" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2a1407" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#2a1407" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                      <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#2a1407"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#2a1407', strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 6, fill: '#b45309' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-yellow-600">
                  <div className="flex flex-col items-center">
                    <ChartBar size={36} />
                    <p className="mt-3 text-sm">No chart available.</p>
                  </div>
                </div>
              )}
            </DashboardChartFrame>
          </DashboardPanel>
          </FeatureGate>

          <aside className={isSidebarExpanded ? 'flex flex-col lg:min-h-full' : 'space-y-4 sm:space-y-6'}>
            {role === 'AGENT' || role === 'ADMIN' ? (
              <DashboardPanel
                variant="chart"
                className={isSidebarExpanded ? 'flex flex-1 flex-col' : undefined}
              >
                <DashboardPanelHeader
                  title="Properties & Ads Status"
                  icon={propertyAdSelection === 'PROPERTIES' ? Home : Tag}
                />
                <div className="mt-4 space-y-3">
                  <DashboardSegmentedControl
                    value={propertyAdSelection}
                    onChange={setPropertyAdSelection}
                    options={[
                      { value: 'PROPERTIES', label: 'Properties' },
                      { value: 'ADS', label: 'Ads' },
                    ]}
                  />
                  {!isSidebarExpanded ? (
                    <DashboardSegmentedControl
                      value={statusMetricSelection}
                      onChange={setStatusMetricSelection}
                      options={[
                        { value: 'APPROVAL', label: 'Approval' },
                        { value: 'STATUS', label: 'Status', disabled: !hasByStatusSupport },
                      ]}
                    />
                  ) : null}
                </div>

                {isSidebarExpanded ? (
                  <div className="mt-4 flex flex-1 flex-col gap-6">
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Approval</p>
                      {approvalStatusTiles.length === 0 ? (
                        <DashboardEmptyState>No approval data available.</DashboardEmptyState>
                      ) : (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {approvalStatusTiles.map(tile => (
                            <div
                              key={tile.label}
                              className="flex min-h-[5.5rem] flex-col justify-center rounded-xl border border-yellow-100 bg-white/70 p-4 sm:min-h-[6.5rem] sm:p-5"
                            >
                              <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{tile.label}</div>
                              <div className="mt-2 text-2xl font-bold text-[#2a1407] sm:text-3xl">
                                {typeof tile.value === 'number' ? tile.value.toLocaleString() : tile.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {hasByStatusSupport && byStatusTiles.length > 0 ? (
                      <div className="flex flex-1 flex-col">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Status</p>
                        <div
                          className={
                            'grid flex-1 gap-3 ' +
                            (byStatusTiles.length === 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3')
                          }
                        >
                          {byStatusTiles.map(tile => (
                            <div
                              key={tile.label}
                              className="flex min-h-[5.5rem] flex-col justify-center rounded-xl border border-yellow-100 bg-white/70 p-4 sm:min-h-[6.5rem] sm:p-5"
                            >
                              <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{tile.label}</div>
                              <div className="mt-2 text-2xl font-bold text-[#2a1407] sm:text-3xl">
                                {typeof tile.value === 'number' ? tile.value.toLocaleString() : tile.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : propertyAdsStatusTiles.length === 0 ? (
                  <DashboardEmptyState>No data available.</DashboardEmptyState>
                ) : (
                  <div className={'mt-4 grid gap-3 ' + (propertyAdsStatusTiles.length === 4 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3')}>
                    {propertyAdsStatusTiles.map(tile => (
                      <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                    ))}
                  </div>
                )}
              </DashboardPanel>
            ) : null}

            {showSubscriptionPanel ? (
            <DashboardPanel variant="chart">
              <DashboardPanelHeader title="Subscription" icon={BadgeCheck} />

              {/* Wallet tab — commented out for now
              {role === 'AGENT' ? (
                <div className="mt-4">
                  <DashboardSegmentedControl
                    value={financeSelection}
                    onChange={setFinanceSelection}
                    options={[
                      { value: 'WALLET', label: 'Wallet' },
                      { value: 'SUBSCRIPTION', label: 'Subscription', disabled: !hasSubscriptionData },
                    ]}
                  />
                </div>
              ) : null}
              */}

              {role === 'AGENT' ? (
                financeTiles.length === 0 ? (
                  <DashboardEmptyState>No subscription data available.</DashboardEmptyState>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {financeTiles.map(tile => (
                      <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                    ))}
                  </div>
                )
              ) : role === 'ADMIN' ? (
                financeTiles.length === 0 ? (
                  <DashboardEmptyState>No data available.</DashboardEmptyState>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {financeTiles.map(tile => (
                      <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                    ))}
                  </div>
                )
              ) : (
                <DashboardEmptyState>No data available.</DashboardEmptyState>
              )}
            </DashboardPanel>
            ) : null}
          </aside>
        </section>
        )}

        {role === 'ADMIN' ? (
          <section className="grid grid-cols-1 gap-4 sm:gap-6 text-sm text-gray-600 lg:grid-cols-3">
            <DashboardPanel variant="chart">
              <DashboardPanelHeader title="Moderation Queue" />
              <div className="mt-4">
                {!hasModerationData ? (
                  <DashboardEmptyState>No items in the moderation queue.</DashboardEmptyState>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {moderationTiles.map(tile => (
                      <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                    ))}
                  </div>
                )}
              </div>
            </DashboardPanel>

            <DashboardPanel variant="chart">
              <DashboardPanelHeader title="Users by Role" />
              {adminRolePieData.length === 0 ? (
                <DashboardEmptyState>No data available.</DashboardEmptyState>
              ) : (
                <>
                  <DashboardChartFrame>
                    <div className="h-full text-[#2a1407]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                          <Tooltip />
                          <Pie data={adminRolePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                            {adminRolePieData.map((_, index) => (
                              <Cell key={index} fill="currentColor" fillOpacity={0.25 + index * 0.2} />
                            ))}
                          </Pie>
                        </RePieChart>
                      </ResponsiveContainer>
                    </div>
                  </DashboardChartFrame>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {adminRolePieData.map(row => (
                      <div key={row.name} className="flex items-center justify-between rounded-xl border border-yellow-200 bg-white/80 px-3 py-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{row.name}</div>
                        <div className="text-sm font-bold text-[#2a1407]">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </DashboardPanel>

            <DashboardPanel variant="chart">
              <DashboardPanelHeader title="Engagement Metrics" />
              {engagementMetrics.length === 0 ? (
                <DashboardEmptyState>No metrics available.</DashboardEmptyState>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {engagementMetrics.map(metric => (
                    <DashboardMetricTile key={metric.label} label={metric.label} value={metric.value} />
                  ))}
                </div>
              )}
            </DashboardPanel>
          </section>
        ) : null}

        {role === 'ADMIN' ? (
          <DashboardPanel variant="chart">
            <DashboardPanelHeader title="Revenue" subtitle="Summary" />

            {revenueTiles.every(t => (typeof t.value === 'number' ? t.value : 0) === 0) &&
            revenuePurposeRows.every(t => (typeof t.value === 'number' ? t.value : 0) === 0) ? (
              <DashboardEmptyState>No revenue data available.</DashboardEmptyState>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {revenueTiles.map(tile => (
                    <DashboardMetricTile key={tile.label} label={tile.label} value={tile.value} />
                  ))}
                </div>

                <div className="rounded-xl border border-yellow-200 bg-white/80 p-3 sm:p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">By Purpose</div>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {revenuePurposeRows.map(row => (
                      <div key={row.label} className="flex items-center justify-between rounded-lg border border-yellow-200 bg-white/70 px-3 py-2">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{row.label}</div>
                        <div className="text-sm font-bold text-[#2a1407]">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DashboardPanel>
        ) : null}

        {role !== 'AGENT' && (
        <section className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          <DashboardPanel variant="chart">
            {role === 'ADMIN' ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-[#2a1407]" />
                    <h3 className="text-lg font-semibold text-[#2a1407]">Recent Users</h3>
                  </div>
                  <Button
                    type="button"
                    onClick={() => router.push('/admin/dashboard/users')}
                    className="rounded-md border border-yellow-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#2a1407]"
                  >
                    View All
                  </Button>
                </div>

                {adminRecentUsers.length === 0 ? (
                  <div className="mt-4 text-sm text-gray-600">No recent users.</div>
                ) : (
                  <ul className="mt-4 divide-y divide-yellow-100 rounded-xl border border-yellow-200 bg-white/70">
                    {adminRecentUsers.map(u => (
                      <li key={u.id} className="flex items-center gap-3 px-3 py-3 hover:bg-yellow-50">
                        <div className="h-10 w-10 overflow-hidden rounded-full border border-yellow-200 bg-yellow-100 text-[#2a1407] flex items-center justify-center text-sm font-semibold">
                          {u.avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={u.avatarUrl} alt={u.fullName} className="h-full w-full object-cover" />
                          ) : (
                            u.initials
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium text-[#2a1407]">{u.fullName}</p>
                            <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#2a1407]">
                              {u.roleLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-gray-600">
                            {u.email || '-'}
                            {u.createdAt ? ` • Joined ${u.createdAt.toLocaleString()}` : ''}
                          </p>
                        </div>

                        {/* <div className="text-xs text-yellow-700">View</div> */}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <>
                {role === 'AGENT' ? (
                  <>
                    <DashboardPanelHeader
                      title="Recent Enquiries"
                      icon={MessageSquare}
                      action={
                        <Link
                          href="/admin/dashboard/property-enquiry"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2a1407] hover:underline"
                        >
                          View All <ArrowRight size={13} />
                        </Link>
                      }
                    />

                    {recentItems.length === 0 ? (
                      <DashboardEmptyState>No recent enquiries yet.</DashboardEmptyState>
                    ) : (
                      <ul className="mt-2 divide-y divide-yellow-100 rounded-xl border border-yellow-200 bg-white/70">
                        {recentItems.map(item => (
                          <li key={item.id}>
                            <Link
                              href="/admin/dashboard/property-enquiry"
                              className="flex items-center justify-between gap-3 px-3.5 py-3 transition hover:bg-yellow-50"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-100 text-xs font-bold text-[#2a1407]">
                                  {(item.title || 'E').trim().charAt(0).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#2a1407]">{item.title}</p>
                                  <p className="mt-0.5 truncate text-xs text-gray-600">{item.meta}</p>
                                </div>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#2a1407]">
                                View <ArrowRight size={12} />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-[#2a1407]">
                      {role === 'BUYER' ? 'Recent Summary' : 'Recent Items'}
                    </h3>

                    {recentItems.length === 0 ? (
                      <div className="mt-4 text-sm text-gray-600">No recent activity.</div>
                    ) : (
                      <ul className="mt-4 space-y-3">
                        {recentItems.map(item => (
                          <li key={item.id} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-yellow-50">
                            <div>
                              <p className="text-sm font-medium text-[#2a1407]">{item.title}</p>
                              <p className="mt-1 text-xs text-gray-600">{item.meta}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </>
            )}
          </DashboardPanel>
          {role === 'AGENT' && (
            <FeatureGate
              locked={isFeatureRestricted(['engagement_metrics', 'analytics'])}
              title="Engagement Metrics Locked"
              description={TRIAL_LOCK_MESSAGE}
              showUpgradeButton={false}
            >
              <DashboardPanel variant="chart" className="h-full">
                <DashboardPanelHeader title="Engagement Metrics" />
                {engagementMetrics.length === 0 ? (
                  <DashboardEmptyState>No metrics available.</DashboardEmptyState>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {engagementMetrics.map(metric => (
                      <DashboardMetricTile key={metric.label} label={metric.label} value={metric.value} />
                    ))}
                  </div>
                )}
              </DashboardPanel>
            </FeatureGate>
          )}

          {role === 'ADMIN' && (
            <DashboardPanel variant="chart">
              <DashboardPanelHeader title="Recent Payments" />
              {adminRecentPayments.length === 0 ? (
                <DashboardEmptyState>No recent payments.</DashboardEmptyState>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-xl border border-yellow-200 bg-white/80">
                  <table className="min-w-full text-left text-sm">
                    <thead className="border-b border-yellow-200 bg-white/60">
                      <tr className="text-xs font-medium uppercase text-gray-600">
                        <th className="px-3 py-2">Order No</th>
                        <th className="px-3 py-2">Purpose</th>
                        <th className="px-3 py-2">Amount</th>
                        <th className="px-3 py-2">Status</th>
                        <th className="px-3 py-2">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-yellow-100">
                      {adminRecentPayments.map((payment, index) => {
                        const date = payment.createdAt ? new Date(payment.createdAt) : null
                        const orderNumber = (payment.orderNumber ?? '').trim() || '-'
                        const purpose = (payment.purpose ?? '').trim() || '-'
                        const status = (payment.status ?? '').trim() || '-'
                        const amountLabel = typeof payment.amount === 'number' ? String(payment.amount) : '-'
                        return (
                          <tr key={payment.id ?? payment.orderNumber ?? `${index}`} className="hover:bg-yellow-50">
                            <td className="px-3 py-2 font-medium text-[#2a1407]">{orderNumber}</td>
                            <td className="px-3 py-2 text-gray-700">{purpose}</td>
                            <td className="px-3 py-2 text-gray-700">{amountLabel}</td>
                            <td className="px-3 py-2 text-gray-700">{status}</td>
                            <td className="px-3 py-2 text-gray-700">{date ? date.toLocaleString() : '-'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </DashboardPanel>
          )}
        </section>
        )}
        {role === 'AGENT' ? (
          <DashboardPanel variant="chart">
            <DashboardPanelHeader
              title="Recent Transactions"
              action={
                <DashboardSegmentedControl
                  value={transactionFilter}
                  onChange={setTransactionFilter}
                  className="sm:min-w-[220px]"
                  options={[
                    { value: 'ALL', label: 'All' },
                    { value: 'CREDIT', label: 'Credit' },
                    { value: 'DEBIT', label: 'Debit' },
                  ]}
                />
              }
            />

            {recentTransactions.length === 0 ? (
              <DashboardEmptyState>No recent transactions.</DashboardEmptyState>
            ) : (
              <ul className="mt-4 divide-y divide-yellow-100 rounded-xl border border-yellow-200 bg-white/80">
                {recentTransactions.map(t => (
                  <li key={t.id} className="flex items-start justify-between gap-4 p-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#2a1407]">{t.type}</span>
                        {t.source ? <span className="text-xs text-gray-600">• {t.source}</span> : null}
                      </div>
                      {t.description ? <div className="mt-1 text-xs text-gray-600 truncate">{t.description}</div> : null}
                      {t.createdAtLabel ? <div className="mt-1 text-xs text-gray-600">{t.createdAtLabel}</div> : null}
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-semibold text-[#2a1407]">{t.amount}</div>
                      {typeof t.balanceAfter === 'number' ? <div className="mt-1 text-xs text-gray-600">Bal: {t.balanceAfter}</div> : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </DashboardPanel>
        ) : null}
    </div>
  )
}
