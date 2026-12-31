'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserX,
  Users,
  XCircle,
} from 'lucide-react'
import { useAuth } from '@/hooks/AuthContext/AuthContextProvider'
import { getUserRoles, hasRole, Roles } from '@/utils/roles/roles'
import CustomLoader from '@/components/ui/CustomComponent/Loader/CustomLoader'
import ModalComponent from '@/components/ui/CustomComponent/Modal/ModalComponent'
import {
  dashboardPageClass,
  DashboardPanel,
  DashboardPanelHeader,
  DashboardStatCard,
} from '@/components/dashboard/DashboardPrimitives'
import { useAdminAgents } from './(hooks)/useAdminAgents'
import { useAdminDeletionRequests } from './(hooks)/useAdminDeletionRequests'
import type { AdminAgentAccount, AgentDeletionRequest } from '@/types/agentAccount'

type ActiveTab = 'agents' | 'deletion-requests'

function formatDate(value?: string | null): string {
  if (!value) return 'N/A'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return 'N/A'
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function AdminAgentsManagementPage() {
  const { user, loading: authLoading } = useAuth()
  const searchParams = useSearchParams()
  const initialTab: ActiveTab =
    searchParams.get('tab') === 'deletion-requests' ? 'deletion-requests' : 'agents'

  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab)

  useEffect(() => {
    if (searchParams.get('tab') === 'deletion-requests') {
      setActiveTab('deletion-requests')
    }
  }, [searchParams])

  const isAdmin = hasRole(getUserRoles(user), [Roles.ADMIN])

  // Agent Management filters & pagination
  const [agentPage, setAgentPage] = useState(1)
  const [agentLimit] = useState(10)
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [isActiveFilter, setIsActiveFilter] = useState<'all' | 'true' | 'false'>('all')

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput)
      setAgentPage(1)
    }, 300)
    return () => clearTimeout(t)
  }, [searchInput])

  // Deletion Requests filters & pagination
  const [reqPage, setReqPage] = useState(1)
  const [reqLimit] = useState(10)
  const [reqStatusFilter, setReqStatusFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL')

  // Confirmation modal states
  const [agentConfirm, setAgentConfirm] = useState<{
    agent: AdminAgentAccount
    action: 'activate' | 'deactivate'
  } | null>(null)

  const [requestConfirm, setRequestConfirm] = useState<{
    request: AgentDeletionRequest
    action: 'approve' | 'reject'
  } | null>(null)
  const [reviewNote, setReviewNote] = useState('')

  const {
    agents,
    total: agentsTotal,
    isLoading: agentsLoading,
    processingId: agentProcessingId,
    error: agentsError,
    activateAgent,
    deactivateAgent,
    mutateAgents,
  } = useAdminAgents({
    page: agentPage,
    limit: agentLimit,
    search: debouncedSearch,
    isActive: isActiveFilter,
    enabled: !authLoading && isAdmin,
  })

  const {
    requests,
    total: requestsTotal,
    isLoading: requestsLoading,
    processingId: reqProcessingId,
    error: requestsError,
    approveRequest,
    rejectRequest,
    mutateRequests,
  } = useAdminDeletionRequests({
    page: reqPage,
    limit: reqLimit,
    status: reqStatusFilter,
    enabled: !authLoading && isAdmin,
  })

  const activeCountOnPage = useMemo(() => agents.filter(a => Boolean(a.isActive)).length, [agents])
  const pendingCountOnPage = useMemo(
    () => requests.filter(r => String(r.status).toUpperCase() === 'PENDING').length,
    [requests],
  )

  if (authLoading) {
    return <CustomLoader text="Verifying permissions..." />
  }

  if (!isAdmin) {
    return (
      <div className={dashboardPageClass}>
        <DashboardPanel className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
            <ShieldAlert size={22} />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#2a1407]">Access Restricted</h1>
          <p className="mt-2 text-sm text-gray-600">
            Only platform administrators can manage agent accounts and review account deletion requests.
          </p>
          <Link
            href="/admin/dashboard"
            className="mt-5 inline-flex items-center rounded-lg bg-[#2a1407] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3e200c]"
          >
            Back to Dashboard
          </Link>
        </DashboardPanel>
      </div>
    )
  }

  const handleConfirmAgentAction = async () => {
    if (!agentConfirm) return
    const { agent, action } = agentConfirm
    const ok =
      action === 'activate' ? await activateAgent(agent.id) : await deactivateAgent(agent.id)
    if (ok) {
      setAgentConfirm(null)
    }
  }

  const handleConfirmRequestAction = async () => {
    if (!requestConfirm) return
    const { request, action } = requestConfirm
    const ok =
      action === 'approve'
        ? await approveRequest(request.id, reviewNote)
        : await rejectRequest(request.id, reviewNote)
    if (ok) {
      setReviewNote('')
      setRequestConfirm(null)
      await mutateAgents()
    }
  }

  const agentTotalPages = Math.max(1, Math.ceil((agentsTotal || 0) / agentLimit))
  const reqTotalPages = Math.max(1, Math.ceil((requestsTotal || 0) / reqLimit))

  return (
    <div className={dashboardPageClass}>
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#2a1407] sm:text-2xl">
            Agent Account Management
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage agent account statuses and review agent account deletion requests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            void mutateAgents()
            void mutateRequests()
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-[#2a1407] shadow-sm transition hover:bg-yellow-50"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <DashboardStatCard label="Total Agents" value={agentsTotal ?? 0} Icon={Users} />
        <DashboardStatCard label="Active (Page)" value={activeCountOnPage} Icon={UserCheck} />
        <DashboardStatCard label="Deletion Requests" value={requestsTotal ?? 0} Icon={ShieldAlert} />
        <DashboardStatCard label="Pending (Page)" value={pendingCountOnPage} Icon={Clock} />
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-yellow-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('agents')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'agents'
              ? 'bg-[#2a1407] text-white shadow-sm'
              : 'border border-yellow-200 bg-white text-[#2a1407] hover:bg-yellow-50'
          }`}
        >
          Agent Accounts ({agentsTotal})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('deletion-requests')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'deletion-requests'
              ? 'bg-[#2a1407] text-white shadow-sm'
              : 'border border-yellow-200 bg-white text-[#2a1407] hover:bg-yellow-50'
          }`}
        >
          Deletion Requests ({requestsTotal})
        </button>
      </div>

      {/* TAB 1: AGENT MANAGEMENT */}
      {activeTab === 'agents' && (
        <DashboardPanel>
          <DashboardPanelHeader
            title="Agent Accounts"
            subtitle="Search agents, filter by active status, and activate or deactivate accounts."
            icon={Users}
          />

          {/* Filters */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search by name, email, or phone..."
                className="w-full rounded-xl border border-yellow-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#2a1407] outline-none focus:border-[#2a1407]"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="agent-active-filter" className="text-xs font-semibold text-gray-600">
                Status:
              </label>
              <select
                id="agent-active-filter"
                value={isActiveFilter}
                onChange={e => {
                  setIsActiveFilter(e.target.value as 'all' | 'true' | 'false')
                  setAgentPage(1)
                }}
                className="rounded-xl border border-yellow-200 bg-white px-3 py-2 text-sm font-medium text-[#2a1407] outline-none focus:border-[#2a1407]"
              >
                <option value="all">All Accounts</option>
                <option value="true">Active Only</option>
                <option value="false">Inactive Only</option>
              </select>
            </div>
          </div>

          {agentsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={24} className="animate-spin text-yellow-700" />
              <span className="ml-2 text-sm text-gray-600">Loading agents...</span>
            </div>
          ) : agentsError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {agentsError}
            </div>
          ) : agents.length === 0 ? (
            <div className="rounded-xl border border-dashed border-yellow-200 bg-yellow-50/30 py-12 text-center text-sm text-gray-600">
              No agent accounts found matching your filters.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-yellow-200 bg-yellow-50/60 text-xs font-semibold uppercase tracking-wider text-[#2a1407]">
                    <th className="px-4 py-3">Agent</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">KYC</th>
                    <th className="px-4 py-3">Account Status</th>
                    <th className="px-4 py-3">Joined</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {agents.map(agent => {
                    const fullName =
                      `${agent.firstName || ''} ${agent.lastName || ''}`.trim() ||
                      agent.companyName ||
                      'Agent'
                    const isBusy = agentProcessingId === agent.id

                    return (
                      <tr key={agent.id} className="hover:bg-yellow-50/30">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-[#2a1407]">{fullName}</p>
                          {agent.companyName && (
                            <p className="text-xs text-gray-500">{agent.companyName}</p>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-700">
                          {agent.email && (
                            <p className="flex items-center gap-1.5">
                              <Mail size={12} className="text-yellow-700" />
                              {agent.email}
                            </p>
                          )}
                          {agent.phoneNumber && (
                            <p className="mt-1 flex items-center gap-1.5">
                              <Phone size={12} className="text-yellow-700" />
                              {agent.phoneNumber}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          {agent.isKycVerified ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                              <ShieldCheck size={12} /> Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-[#2a1407]">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          {agent.isActive ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                              <UserCheck size={12} /> Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                              <UserX size={12} /> Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-600">
                          {formatDate(agent.createdAt)}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {agent.isActive ? (
                            <button
                              type="button"
                              disabled={Boolean(agentProcessingId)}
                              onClick={() => setAgentConfirm({ agent, action: 'deactivate' })}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              {isBusy ? (
                                <span key="busy" className="inline-flex items-center gap-1.5">
                                  <Loader2 size={12} className="animate-spin" />
                                  <span>Deactivate</span>
                                </span>
                              ) : (
                                <span key="idle">Deactivate</span>
                              )}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={Boolean(agentProcessingId)}
                              onClick={() => setAgentConfirm({ agent, action: 'activate' })}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                            >
                              {isBusy ? (
                                <span key="busy" className="inline-flex items-center gap-1.5">
                                  <Loader2 size={12} className="animate-spin" />
                                  <span>Activate</span>
                                </span>
                              ) : (
                                <span key="idle">Activate</span>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {agentsTotal > agentLimit && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-xs text-gray-600">
              <span>
                Page {agentPage} of {agentTotalPages} ({agentsTotal} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={agentPage <= 1}
                  onClick={() => setAgentPage(p => Math.max(1, p - 1))}
                  className="rounded-lg border border-yellow-200 bg-white px-3 py-1.5 font-semibold text-[#2a1407] hover:bg-yellow-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={agentPage >= agentTotalPages}
                  onClick={() => setAgentPage(p => p + 1)}
                  className="rounded-lg border border-yellow-200 bg-white px-3 py-1.5 font-semibold text-[#2a1407] hover:bg-yellow-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </DashboardPanel>
      )}

      {/* TAB 2: DELETION REQUESTS */}
      {activeTab === 'deletion-requests' && (
        <DashboardPanel>
          <DashboardPanelHeader
            title="Account Deletion Requests"
            subtitle="Review pending deletion requests and approve or reject them."
            icon={ShieldAlert}
          />

          <div className="mb-5 flex items-center justify-end gap-2">
            <label htmlFor="deletion-status-filter" className="text-xs font-semibold text-gray-600">
              Status:
            </label>
            <select
              id="deletion-status-filter"
              value={reqStatusFilter}
              onChange={e => {
                setReqStatusFilter(e.target.value as 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED')
                setReqPage(1)
              }}
              className="rounded-xl border border-yellow-200 bg-white px-3 py-2 text-sm font-medium text-[#2a1407] outline-none focus:border-[#2a1407]"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {requestsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={24} className="animate-spin text-yellow-700" />
              <span className="ml-2 text-sm text-gray-600">Loading deletion requests...</span>
            </div>
          ) : requestsError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {requestsError}
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-yellow-200 bg-yellow-50/30 py-12 text-center text-sm text-gray-600">
              No account deletion requests found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-yellow-200 bg-yellow-50/60 text-xs font-semibold uppercase tracking-wider text-[#2a1407]">
                    <th className="px-4 py-3">Agent</th>
                    <th className="px-4 py-3">Reason</th>
                    <th className="px-4 py-3">Submitted</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {requests.map(req => {
                    const person = req.agent || req.user
                    const name =
                      `${person?.firstName || ''} ${person?.lastName || ''}`.trim() || 'Agent'
                    const statusUpper = String(req.status || '').toUpperCase()
                    const isPending = statusUpper === 'PENDING'
                    const isBusy = reqProcessingId === req.id

                    return (
                      <tr key={req.id} className="hover:bg-yellow-50/30">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-[#2a1407]">{name}</p>
                          {person?.email && <p className="text-xs text-gray-500">{person.email}</p>}
                          {person?.phoneNumber && (
                            <p className="text-xs text-gray-500">{person.phoneNumber}</p>
                          )}
                        </td>
                        <td className="max-w-xs px-4 py-3.5 text-xs text-gray-700">
                          {req.reason || <span className="text-gray-400">No reason provided</span>}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-600">
                          {formatDate(req.createdAt)}
                        </td>
                        <td className="px-4 py-3.5">
                          {statusUpper === 'APPROVED' ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                              <CheckCircle2 size={12} /> Approved
                            </span>
                          ) : statusUpper === 'REJECTED' ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                              <XCircle size={12} /> Rejected
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-yellow-300 bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-[#2a1407]">
                              <Clock size={12} /> Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {isPending ? (
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                disabled={Boolean(reqProcessingId)}
                                onClick={() => {
                                  setReviewNote('')
                                  setRequestConfirm({ request: req, action: 'approve' })
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                              >
                                {isBusy ? (
                                  <span key="busy" className="inline-flex items-center gap-1">
                                    <Loader2 size={12} className="animate-spin" />
                                    <span>Approve</span>
                                  </span>
                                ) : (
                                  <span key="idle">Approve</span>
                                )}
                              </button>
                              <button
                                type="button"
                                disabled={Boolean(reqProcessingId)}
                                onClick={() => {
                                  setReviewNote('')
                                  setRequestConfirm({ request: req, action: 'reject' })
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">Reviewed</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {requestsTotal > reqLimit && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-xs text-gray-600">
              <span>
                Page {reqPage} of {reqTotalPages} ({requestsTotal} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={reqPage <= 1}
                  onClick={() => setReqPage(p => Math.max(1, p - 1))}
                  className="rounded-lg border border-yellow-200 bg-white px-3 py-1.5 font-semibold text-[#2a1407] hover:bg-yellow-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={reqPage >= reqTotalPages}
                  onClick={() => setReqPage(p => p + 1)}
                  className="rounded-lg border border-yellow-200 bg-white px-3 py-1.5 font-semibold text-[#2a1407] hover:bg-yellow-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </DashboardPanel>
      )}

      {/* Agent Activate / Deactivate Confirmation Modal */}
      <ModalComponent
        open={Boolean(agentConfirm)}
        onClose={() => {
          if (!agentProcessingId) setAgentConfirm(null)
        }}
        title={agentConfirm?.action === 'activate' ? 'Activate Agent Account' : 'Deactivate Agent Account'}
        widthClass="max-w-md"
        footer={null}
      >
        {agentConfirm && (
          <div className="space-y-4">
            <p className="text-sm text-gray-700">
              Are you sure you want to{' '}
              <strong className="text-[#2a1407]">{agentConfirm.action}</strong> the agent account for{' '}
              <strong>
                {`${agentConfirm.agent.firstName || ''} ${agentConfirm.agent.lastName || ''}`.trim() ||
                  agentConfirm.agent.email ||
                  'this agent'}
              </strong>
              ?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={Boolean(agentProcessingId)}
                onClick={() => setAgentConfirm(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={Boolean(agentProcessingId)}
                onClick={() => void handleConfirmAgentAction()}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white disabled:opacity-50 ${
                  agentConfirm.action === 'activate'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {agentProcessingId ? (
                  <span key="busy" className="inline-flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    <span>Confirm {agentConfirm.action === 'activate' ? 'Activation' : 'Deactivation'}</span>
                  </span>
                ) : (
                  <span key="idle">Confirm {agentConfirm.action === 'activate' ? 'Activation' : 'Deactivation'}</span>
                )}
              </button>
            </div>
          </div>
        )}
      </ModalComponent>

      {/* Deletion Request Approve / Reject Confirmation Modal */}
      <ModalComponent
        open={Boolean(requestConfirm)}
        onClose={() => {
          if (!reqProcessingId) setRequestConfirm(null)
        }}
        title={
          requestConfirm?.action === 'approve'
            ? 'Approve Deletion Request'
            : 'Reject Deletion Request'
        }
        widthClass="max-w-md"
        footer={null}
      >
        {requestConfirm && (
          <div className="space-y-4">
            <p className="text-sm text-gray-700">
              Confirm whether you want to{' '}
              <strong className="text-[#2a1407]">{requestConfirm.action}</strong> this agent account
              deletion request.
            </p>

            <div>
              <label htmlFor="admin-review-note" className="block text-xs font-semibold text-[#2a1407]">
                {requestConfirm.action === 'reject' ? 'Rejection Reason (optional)' : 'Admin Note (optional)'}
              </label>
              <textarea
                id="admin-review-note"
                rows={3}
                value={reviewNote}
                onChange={e => setReviewNote(e.target.value)}
                placeholder="Add a note for this decision..."
                className="mt-1.5 w-full rounded-xl border border-yellow-200 bg-white px-3 py-2 text-sm text-[#2a1407] outline-none focus:border-[#2a1407]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={Boolean(reqProcessingId)}
                onClick={() => setRequestConfirm(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={Boolean(reqProcessingId)}
                onClick={() => void handleConfirmRequestAction()}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white disabled:opacity-50 ${
                  requestConfirm.action === 'approve'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {reqProcessingId ? (
                  <span key="busy" className="inline-flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    <span>Confirm {requestConfirm.action === 'approve' ? 'Approval' : 'Rejection'}</span>
                  </span>
                ) : (
                  <span key="idle">Confirm {requestConfirm.action === 'approve' ? 'Approval' : 'Rejection'}</span>
                )}
              </button>
            </div>
          </div>
        )}
      </ModalComponent>
    </div>
  )
}
