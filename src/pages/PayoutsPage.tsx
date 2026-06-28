import { useEffect, useMemo, useState } from 'react'
import { IconCash, IconPlus } from '@tabler/icons-react'
import { useCrm } from '../context/CrmContext'
import { formatCurrency, getPayoutTypeLabel } from '../data/initialData'
import { ViewBar } from '../components/views/ViewBar'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import type { PayoutType } from '../types'
import './PayoutsPage.css'

type AddForm = {
  workerId: string
  type: PayoutType
  amount: string
  date: string
  note: string
}

const EMPTY_FORM: AddForm = {
  workerId: '',
  type: 'earning',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

export function PayoutsPage() {
  const { workers, payouts, addPayout, getWorkerPayoutSummary } = useCrm()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null)
  const [form, setForm] = useState<AddForm>(EMPTY_FORM)

  useEffect(() => {
    if (!selectedWorkerId && workers.length > 0) {
      setSelectedWorkerId(workers[0].id)
    }
  }, [workers, selectedWorkerId])

  const totalRemaining = useMemo(
    () => workers.reduce((s, w) => s + Math.max(0, getWorkerPayoutSummary(w.id).remaining), 0),
    [workers, payouts, getWorkerPayoutSummary],
  )

  const openAddModal = (workerId: string, type: PayoutType = 'earning') => {
    setForm({ ...EMPTY_FORM, workerId, type, date: new Date().toISOString().slice(0, 10) })
    setModalOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(form.amount)
    if (!form.workerId || !amount || amount <= 0) return

    addPayout({
      workerId: form.workerId,
      type: form.type,
      amount,
      date: form.date,
      note: form.note || undefined,
    })
    setModalOpen(false)
    setForm(EMPTY_FORM)
  }

  const workerPayouts = selectedWorkerId
    ? payouts.filter((p) => p.workerId === selectedWorkerId).sort((a, b) => b.date.localeCompare(a.date))
    : []

  const selectedWorker = workers.find((w) => w.id === selectedWorkerId)

  return (
    <div className="payouts-page">
      <div className="payouts-page__main">
        <ViewBar
          title="Payouts"
          icon={<IconCash size={16} stroke={1.5} style={{ color: '#3e8f68' }} />}
          recordCount={workers.length}
          onNewRecord={() => {
            setForm({ ...EMPTY_FORM, workerId: selectedWorkerId ?? workers[0]?.id ?? '', date: new Date().toISOString().slice(0, 10) })
            setModalOpen(true)
          }}
          newRecordLabel="Add payout"
        />

        <div className="payouts-page__summary">
          <div className="payouts-page__summary-item">
            <span className="payouts-page__summary-label">Total remaining to pay</span>
            <span className="payouts-page__summary-value payouts-page__summary-value--highlight">
              {formatCurrency(totalRemaining)}
            </span>
          </div>
        </div>

        <div className="payouts-page__list">
          {workers.map((worker) => {
            const summary = getWorkerPayoutSummary(worker.id)
            const isSelected = selectedWorkerId === worker.id

            return (
              <div
                key={worker.id}
                className={`payouts-card ${isSelected ? 'payouts-card--selected' : ''}`}
                onClick={() => setSelectedWorkerId(worker.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedWorkerId(worker.id)}
              >
                <div className="payouts-card__header">
                  <Avatar name={worker.name} size="md" />
                  <div className="payouts-card__info">
                    <div className="payouts-card__name">{worker.name}</div>
                    <div className="payouts-card__role">
                      {worker.role} · {worker.payPeriod} · {formatCurrency(worker.rate)}
                    </div>
                  </div>
                  <div className="payouts-card__remaining">
                    <span className="payouts-card__remaining-label">Remaining</span>
                    <span className={`payouts-card__remaining-value ${summary.remaining > 0 ? 'payouts-card__remaining-value--due' : ''}`}>
                      {formatCurrency(Math.max(0, summary.remaining))}
                    </span>
                  </div>
                </div>

                <div className="payouts-card__stats">
                  <div className="payouts-card__stat">
                    <span>Earned</span>
                    <strong>{formatCurrency(summary.earned)}</strong>
                  </div>
                  <div className="payouts-card__stat">
                    <span>Advance payments</span>
                    <strong>{formatCurrency(summary.advances)}</strong>
                  </div>
                  <div className="payouts-card__stat">
                    <span>Paid</span>
                    <strong>{formatCurrency(summary.paid)}</strong>
                  </div>
                </div>

                <div className="payouts-card__actions" onClick={(e) => e.stopPropagation()}>
                  <Button variant="secondary" size="sm" onClick={() => openAddModal(worker.id, 'earning')}>
                    + Earning
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => openAddModal(worker.id, 'advance')}>
                    + Advance
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => openAddModal(worker.id, 'payment')}>
                    + Payment
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selectedWorker && (
        <aside className="payouts-page__history">
          <div className="payouts-page__history-header">
            <Avatar name={selectedWorker.name} size="md" />
            <div>
              <h2>{selectedWorker.name}</h2>
              <p className="payouts-page__history-sub">
                {selectedWorker.payPeriod.charAt(0).toUpperCase() + selectedWorker.payPeriod.slice(1)} pay · {selectedWorker.role}
              </p>
            </div>
          </div>

          <div className="payouts-page__history-list">
            {workerPayouts.length === 0 ? (
              <p className="payouts-page__history-empty">No entries yet</p>
            ) : (
              workerPayouts.map((entry) => (
                <div key={entry.id} className={`payouts-entry payouts-entry--${entry.type}`}>
                  <div className="payouts-entry__top">
                    <span className="payouts-entry__type">
                      {getPayoutTypeLabel(entry.type)}
                    </span>
                    <span className="payouts-entry__amount">{formatCurrency(entry.amount)}</span>
                  </div>
                  <div className="payouts-entry__meta">
                    <span>{entry.date}</span>
                    {entry.note && <span>{entry.note}</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      )}

      {modalOpen && (
        <Modal
          title={
            form.type === 'earning'
              ? 'Add earnings'
              : form.type === 'advance'
                ? 'Add advance payment'
                : 'Record payment'
          }
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="worker">Worker</label>
              <select
                id="worker"
                value={form.workerId}
                onChange={(e) => setForm({ ...form, workerId: e.target.value })}
                required
              >
                <option value="">Select worker</option>
                {workers.map((w) => (
                  <option key={w.id} value={w.id}>{w.name} — {w.role}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as PayoutType })}
              >
                <option value="earning">Earnings (daily / weekly / monthly)</option>
                <option value="advance">Advance payment</option>
                <option value="payment">Payment (salary paid)</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="amount">Amount (MDL)</label>
              <input
                id="amount"
                type="number"
                min="1"
                step="1"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="e.g. 2500"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="note">Note (optional)</label>
              <input
                id="note"
                type="text"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="e.g. Week 26 earnings, advance for rent..."
              />
            </div>

            <div className="form-actions">
              <Button variant="secondary" onClick={() => setModalOpen(false)} type="button">
                Cancel
              </Button>
              <Button variant="primary" type="submit" icon={<IconPlus size={16} stroke={1.5} />}>
                Add
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
