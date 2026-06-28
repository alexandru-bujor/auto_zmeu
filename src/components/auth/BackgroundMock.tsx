import { IconCar } from '@tabler/icons-react'
import { useCrm } from '../../context/CrmContext'
import { formatCurrency } from '../../data/initialData'
import { PersonCell } from '../views/RecordTable'
import './BackgroundMock.css'

export function BackgroundMock() {
  const { cars } = useCrm()
  const inProgress = cars.filter((c) => c.status === 'in_progress').slice(0, 6)

  return (
    <div className="bg-mock" aria-hidden="true">
      <div className="bg-mock__sidebar">
        <div className="bg-mock__sidebar-header">
          <div className="bg-mock__workspace">
            <span>🚗</span>
            <span>Auto Zmeu</span>
          </div>
        </div>
        <div className="bg-mock__sidebar-items">
          <div className="bg-mock__sidebar-item bg-mock__sidebar-item--active">
            <IconCar size={16} stroke={1.5} style={{ color: '#1961ed' }} />
            <span>Cars</span>
          </div>
        </div>
      </div>

      <div className="bg-mock__main">
        <div className="bg-mock__card">
          <div className="bg-mock__view-bar">
            <div className="bg-mock__view-title">
              <IconCar size={16} stroke={1.5} style={{ color: '#1961ed' }} />
              <span>Cars — In progress</span>
            </div>
          </div>
          <div className="bg-mock__table">
            <div className="bg-mock__table-header">
              <div className="bg-mock__col bg-mock__col--name">Car</div>
              <div className="bg-mock__col">Plate</div>
              <div className="bg-mock__col">Customer</div>
              <div className="bg-mock__col">Price</div>
            </div>
            {inProgress.map((c) => (
              <div key={c.id} className="bg-mock__table-row">
                <div className="bg-mock__col bg-mock__col--name">
                  {c.make} {c.model}
                </div>
                <div className="bg-mock__col">{c.plateNumber}</div>
                <div className="bg-mock__col">
                  <PersonCell name={c.customerName} />
                </div>
                <div className="bg-mock__col">{formatCurrency(c.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
