import { useEffect, useState } from 'react'
import { useCrm } from '../../context/CrmContext'
import { formatCurrency } from '../../data/initialData'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import type { Car, CarStatus } from '../../types'

type AddCarModalProps = {
  onClose: () => void
  onCreated: (car: Car) => void
  defaultStatus?: CarStatus
}

const EMPTY = {
  make: '',
  model: '',
  year: String(new Date().getFullYear()),
  plateNumber: '',
  customerName: '',
  customerPhone: '',
  serviceType: '',
  workerIds: [] as string[],
  status: 'in_progress' as CarStatus,
  startedAt: new Date().toISOString().slice(0, 10),
  completedAt: '',
  price: '',
  notes: '',
}

export function AddCarModal({ onClose, onCreated, defaultStatus = 'in_progress' }: AddCarModalProps) {
  const { workers, addCar, findCarsByPlate } = useCrm()
  const [form, setForm] = useState({ ...EMPTY, status: defaultStatus })
  const [history, setHistory] = useState<ReturnType<typeof findCarsByPlate>>([])

  useEffect(() => {
    if (form.plateNumber.trim().length >= 3) {
      setHistory(findCarsByPlate(form.plateNumber))
    } else {
      setHistory([])
    }
  }, [form.plateNumber, findCarsByPlate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const price = parseFloat(form.price) || 0
    const car = addCar({
      make: form.make.trim(),
      model: form.model.trim(),
      year: parseInt(form.year, 10) || new Date().getFullYear(),
      plateNumber: form.plateNumber.trim().toUpperCase(),
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      serviceType: form.serviceType.trim(),
      assignedWorkerIds: form.workerIds,
      status: form.status,
      startedAt: form.startedAt,
      completedAt: form.status === 'done' ? (form.completedAt || new Date().toISOString().slice(0, 10)) : undefined,
      price,
      notes: form.notes.trim() || undefined,
    })
    onCreated(car)
    onClose()
  }

  const toggleWorker = (id: string) => {
    setForm((f) => ({
      ...f,
      workerIds: f.workerIds.includes(id) ? f.workerIds.filter((w) => w !== id) : [...f.workerIds, id],
    }))
  }

  return (
    <Modal title="Add car" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {history.length > 0 && (
          <div className="form-history">
            <strong>Service history for this plate ({history.length})</strong>
            <ul>
              {history.map((h) => (
                <li key={h.id}>
                  {h.serviceType} — {h.status === 'done' ? `Done ${h.completedAt}` : 'In progress'} — {formatCurrency(h.price)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="make">Make</label>
            <input id="make" value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} required placeholder="BMW" />
          </div>
          <div className="form-field">
            <label htmlFor="model">Model</label>
            <input id="model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} required placeholder="320d" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="year">Year</label>
            <input id="year" type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} required />
          </div>
          <div className="form-field">
            <label htmlFor="plate">Plate number</label>
            <input id="plate" value={form.plateNumber} onChange={(e) => setForm({ ...form, plateNumber: e.target.value })} required placeholder="B 123 ABC" />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select id="status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CarStatus })}>
            <option value="in_progress">In progress (currently in shop)</option>
            <option value="done">Already serviced (historical record)</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="customer">Customer</label>
            <input id="customer" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} required />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="service">Service</label>
          <input id="service" value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })} required placeholder="Engine repair, repaint..." />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="price">Price (MDL)</label>
            <input id="price" type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div className="form-field">
            <label htmlFor="started">Started</label>
            <input id="started" type="date" value={form.startedAt} onChange={(e) => setForm({ ...form, startedAt: e.target.value })} required />
          </div>
        </div>

        {form.status === 'done' && (
          <div className="form-field">
            <label htmlFor="completed">Completed date</label>
            <input id="completed" type="date" value={form.completedAt} onChange={(e) => setForm({ ...form, completedAt: e.target.value })} />
          </div>
        )}

        <div className="form-field">
          <label>Assign workers</label>
          <div className="form-chips">
            {workers.filter((w) => w.active).map((w) => (
              <button
                key={w.id}
                type="button"
                className={`form-chip ${form.workerIds.includes(w.id) ? 'form-chip--active' : ''}`}
                onClick={() => toggleWorker(w.id)}
              >
                {w.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>

        <div className="form-actions">
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">Add car</Button>
        </div>
      </form>
    </Modal>
  )
}
