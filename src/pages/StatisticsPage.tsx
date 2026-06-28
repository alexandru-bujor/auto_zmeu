import {
  IconCar,
  IconCash,
  IconChartBar,
  IconCheck,
  IconInbox,
  IconTool,
  IconUsers,
} from '@tabler/icons-react'
import { useCrm } from '../context/CrmContext'
import { formatCurrency } from '../data/initialData'
import './StatisticsPage.css'

export function StatisticsPage() {
  const { stats, cars, workers, payouts } = useCrm()

  const recentDone = cars
    .filter((c) => c.status === 'done')
    .slice(-5)
    .reverse()

  const topWorkers = workers
    .map((w) => {
      const earned = payouts
        .filter((p) => p.workerId === w.id && p.type === 'earning')
        .reduce((s, p) => s + p.amount, 0)
      return { ...w, earned }
    })
    .sort((a, b) => b.earned - a.earned)
    .slice(0, 5)

  return (
    <div className="stats-page">
      <div className="stats-page__header">
        <IconChartBar size={20} stroke={1.5} />
        <h1>Statistics</h1>
      </div>

      <div className="stats-page__grid">
        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--blue">
            <IconTool size={20} stroke={1.5} />
          </div>
          <div className="stats-card__value">{stats.carsInProgress}</div>
          <div className="stats-card__label">Cars in progress</div>
        </div>

        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--green">
            <IconCheck size={20} stroke={1.5} />
          </div>
          <div className="stats-card__value">{stats.carsDone}</div>
          <div className="stats-card__label">Cars completed</div>
        </div>

        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--purple">
            <IconUsers size={20} stroke={1.5} />
          </div>
          <div className="stats-card__value">{stats.activeWorkers}</div>
          <div className="stats-card__label">Active workers</div>
        </div>

        <div className="stats-card">
          <div className="stats-card__icon stats-card__icon--orange">
            <IconInbox size={20} stroke={1.5} />
          </div>
          <div className="stats-card__value">{stats.pendingRequests}</div>
          <div className="stats-card__label">Pending requests</div>
        </div>

        <div className="stats-card stats-card--wide">
          <div className="stats-card__icon stats-card__icon--green">
            <IconCar size={20} stroke={1.5} />
          </div>
          <div>
            <div className="stats-card__value">{formatCurrency(stats.totalRevenue)}</div>
            <div className="stats-card__label">Total revenue (completed jobs)</div>
          </div>
        </div>

        <div className="stats-card stats-card--wide">
          <div className="stats-card__icon stats-card__icon--orange">
            <IconCash size={20} stroke={1.5} />
          </div>
          <div>
            <div className="stats-card__value">{formatCurrency(stats.totalRemainingPayouts)}</div>
            <div className="stats-card__label">Remaining payouts to workers</div>
          </div>
        </div>
      </div>

      <div className="stats-page__panels">
        <div className="stats-panel">
          <h2>Recently completed</h2>
          {recentDone.length === 0 ? (
            <p className="stats-panel__empty">No completed jobs yet</p>
          ) : (
            <ul className="stats-panel__list">
              {recentDone.map((car) => (
                <li key={car.id} className="stats-panel__item">
                  <span>{car.make} {car.model} — {car.plateNumber}</span>
                  <span className="stats-panel__value">{formatCurrency(car.price)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="stats-panel">
          <h2>Top earners</h2>
          <ul className="stats-panel__list">
            {topWorkers.map((w) => (
              <li key={w.id} className="stats-panel__item">
                <span>{w.name} <em>({w.role})</em></span>
                <span className="stats-panel__value">{formatCurrency(w.earned)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
