import { useState } from 'react'
import { useCrm } from '../../context/CrmContext'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'

type AddWorkerModalProps = {
  onClose: () => void
}

export function AddWorkerModal({ onClose }: AddWorkerModalProps) {
  const { addWorker } = useCrm()
  const [form, setForm] = useState({
    name: '',
    role: '',
    phone: '',
    payPeriod: 'weekly' as 'daily' | 'weekly' | 'monthly',
    rate: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addWorker({
      name: form.name.trim(),
      role: form.role.trim(),
      phone: form.phone.trim(),
      payPeriod: form.payPeriod,
      rate: parseFloat(form.rate) || 0,
      active: true,
    })
    onClose()
  }

  return (
    <Modal title="Add worker" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="w-name">Name</label>
          <input id="w-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="form-field">
          <label htmlFor="w-role">Role</label>
          <input id="w-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required placeholder="Mechanic, Painter..." />
        </div>
        <div className="form-field">
          <label htmlFor="w-phone">Phone</label>
          <input id="w-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="w-period">Pay period</label>
            <select id="w-period" value={form.payPeriod} onChange={(e) => setForm({ ...form, payPeriod: e.target.value as typeof form.payPeriod })}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="w-rate">Rate (MDL)</label>
            <input id="w-rate" type="number" min="0" value={form.rate} onChange={(e) => setForm({ ...form, rate: e.target.value })} required />
          </div>
        </div>
        <div className="form-actions">
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">Add worker</Button>
        </div>
      </form>
    </Modal>
  )
}
