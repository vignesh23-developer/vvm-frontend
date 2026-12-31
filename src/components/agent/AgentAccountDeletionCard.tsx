'use client'

import { useState } from 'react'
import { AlertTriangle, Clock, CheckCircle2, XCircle, Loader2, RefreshCw, Trash2 } from 'lucide-react'
import ModalComponent from '@/components/ui/CustomComponent/Modal/ModalComponent'
import { useAgentDeletionRequests } from './hooks/useAgentDeletionRequests'
import type { DeletionRequestStatus } from '@/types/agentAccount'

function StatusBadge({ status }: { status: DeletionRequestStatus }) {
  const normalized = String(status || '').toUpperCase()

  if (normalized === 'APPROVED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
        <CheckCircle2 size={12} />
        Approved
      </span>
    )
  }

  if (normalized === 'REJECTED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
        <XCircle size={12} />
        Rejected
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-yellow-300 bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-[#2a1407]">
      <Clock size={12} />
      Pending
    </span>
  )
}

function formatDate(value?: string | null): string {
  if (!value) return 'N/A'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'N/A'
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function AgentAccountDeletionCard() {
  const {
    requests,
    hasPendingRequest,
    isLoading,
    isSubmitting,
    error,
    submitDeletionRequest,
    refetch,
  } = useAgentDeletionRequests(true)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [reason, setReason] = useState('')

  const handleConfirmSubmit = async () => {
    const ok = await submitDeletionRequest(reason)
    if (ok) {
      setReason('')
      setIsModalOpen(false)
    }
  }

  return (
    <section className="rounded-2xl border border-[#e8d5c4] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#2a1407]">Agent Account Deletion</h2>
          <p className="mt-1 text-xs leading-relaxed text-[#7a4a1d]">
            Submit a request to deactivate and delete your agent account. Requests are reviewed by an administrator.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#e8d5c4] bg-white px-3 py-2 text-xs font-semibold text-[#2a1407] transition hover:bg-[#fdf5eb] disabled:opacity-50"
          >
            <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            disabled={hasPendingRequest || isLoading || isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={14} />
            <span>Request Account Deletion</span>
          </button>
        </div>
      </div>

      {hasPendingRequest && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-yellow-200 bg-yellow-50 p-3.5 text-xs text-[#2a1407]">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-yellow-700" />
          <p>
            You already have a <strong>Pending</strong> account deletion request. Duplicate submissions are disabled until an administrator reviews it.
          </p>
        </div>
      )}

      {/* History */}
      <div className="mt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7a4a1d]">Request History</h3>

        {isLoading ? (
          <div className="mt-3 flex items-center justify-center rounded-xl border border-[#e8d5c4] bg-[#fdf5eb]/40 py-8">
            <Loader2 size={20} className="animate-spin text-[#7a4a1d]" />
            <span className="ml-2 text-xs text-[#7a4a1d]">Loading deletion requests...</span>
          </div>
        ) : error ? (
          <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            {error}
          </div>
        ) : requests.length === 0 ? (
          <div className="mt-3 rounded-xl border border-dashed border-[#e8d5c4] bg-[#fdf5eb]/40 p-5 text-center text-xs text-[#7a4a1d]">
            No account deletion requests submitted yet.
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {requests.map(req => (
              <div
                key={req.id}
                className="rounded-xl border border-[#e8d5c4] bg-[#fdf5eb]/30 p-4 transition hover:bg-[#fdf5eb]/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge status={req.status} />
                  <span className="text-xs text-[#7a4a1d]">Submitted: {formatDate(req.createdAt)}</span>
                </div>

                {req.reason && (
                  <p className="mt-2.5 text-xs text-[#2a1407]">
                    <span className="font-semibold">Reason:</span> {req.reason}
                  </p>
                )}

                {(req.rejectionReason || req.adminNotes) && (
                  <p className="mt-1.5 text-xs text-gray-700">
                    <span className="font-semibold">Admin Note:</span> {req.rejectionReason || req.adminNotes}
                  </p>
                )}

                {req.reviewedAt && (
                  <p className="mt-1.5 text-[11px] text-gray-500">Reviewed: {formatDate(req.reviewedAt)}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <ModalComponent
        open={isModalOpen}
        onClose={() => {
          if (!isSubmitting) setIsModalOpen(false)
        }}
        title="Confirm Account Deletion Request"
        widthClass="max-w-md"
        footer={null}
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-800">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-red-600" />
            <p>
              Submitting this request notifies the platform administrator to review and deactivate/delete your agent account. This will not immediately delete your account until approved.
            </p>
          </div>

          <div>
            <label htmlFor="agent-deletion-reason" className="block text-xs font-semibold text-[#2a1407]">
              Reason for deletion <span className="font-normal text-gray-500">(optional)</span>
            </label>
            <textarea
              id="agent-deletion-reason"
              rows={3}
              maxLength={500}
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Share why you want to delete your agent account..."
              className="mt-1.5 w-full rounded-xl border border-[#e8d5c4] bg-white px-3.5 py-2.5 text-sm text-[#2a1407] outline-none focus:border-[#2a1407]"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsModalOpen(false)}
              className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isSubmitting || hasPendingRequest}
              onClick={() => void handleConfirmSubmit()}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <span key="submitting" className="inline-flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  <span>Submitting...</span>
                </span>
              ) : (
                <span key="idle">Confirm &amp; Submit</span>
              )}
            </button>
          </div>
        </div>
      </ModalComponent>
    </section>
  )
}
