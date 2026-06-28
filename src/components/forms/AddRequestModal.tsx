import { useState } from 'react'
import { useCrm } from '../../context/CrmContext'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'

type AddRequestModalProps = {
  onClose: () => void
}

export function AddRequestModal({ onClose }: AddRequestModalProps) {
  const { addRequest } = useCrm()
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    carDescription: '',
    serviceNeeded: '',
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addRequest({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      carDescription: form.carDescription.trim(),
      serviceNeeded: form.serviceNeeded.trim(),
      notes: form.notes.trim() || undefined,
    })
    onClose()
  }

  return (
    <Modal title="New request" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="r-customer">Customer</label>
            <input id="r-customer" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
          </div>
          <div className="form-field">
            <label htmlFor="r-phone">Phone</label>
            <input id="r-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="r-car">Car description</label>
          <input id="r-car" value={form.carDescription} onChange={(e) => setForm({ ...form, carDescription: e.target.value })} required placeholder="BMW 320d 2018" />
        </div>
        <div className="form-field">
          <label htmlFor="r-service">Service needed</label>
          <input id="r-service" value={form.serviceNeeded} onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })} required />
        </div>
        <div className="form-field">
          <label htmlFor="r-notes">Notes</label>
          <textarea id="r-notes" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <div className="form-actions">
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">Add request</Button>
        </div>
      </form>
    </Modal>
  )
}
