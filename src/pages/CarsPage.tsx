import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconCar, IconCheck, IconSearch, IconTool, IconX } from '@tabler/icons-react'
import { useCrm } from '../context/CrmContext'
import { useSearch } from '../context/SearchContext'
import { formatCurrency } from '../data/initialData'
import { useIsMobile } from '../hooks/useIsMobile'
import { ViewBar } from '../components/views/ViewBar'
import { RecordTable, PersonCell, StageBadge, type TableColumn } from '../components/views/RecordTable'
import { RecordDetail } from '../components/views/RecordDetail'
import { Button } from '../components/ui/Button'
import { AddCarModal } from '../components/forms/AddCarModal'
import type { Car } from '../types'
import './ObjectPage.css'
import './CarsPage.css'

type Tab = 'in_progress' | 'done' | 'all'
type SortKey = 'started_desc' | 'started_asc' | 'price_desc' | 'price_asc' | 'plate_asc'

function buildCarFields(
  car: Car,
  getWorkerNames: (ids: string[]) => string,
  actions?: React.ReactNode,
) {
  return [
    { label: 'Year', value: car.year },
    { label: 'Customer', value: car.customerName },
    { label: 'Phone', value: car.customerPhone },
    { label: 'Service', value: car.serviceType },
    { label: 'Workers', value: getWorkerNames(car.assignedWorkerIds) },
    { label: 'Price', value: formatCurrency(car.price) },
    { label: 'Started', value: car.startedAt },
    { label: 'Completed', value: car.completedAt ?? '—' },
    { label: 'Notes', value: car.notes ?? '—' },
    ...(actions ? [{ label: 'Action', value: actions }] : []),
  ]
}

export function CarsPage() {
  const { cars, workers, updateCarStatus, findCarsByPlate } = useCrm()
  const { query, clearQuery } = useSearch()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [tab, setTab] = useState<Tab>('in_progress')
  const [detailOpen, setDetailOpen] = useState(false)
  const [detailTab, setDetailTab] = useState('home')
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  const [sortKey, setSortKey] = useState<SortKey>('started_desc')
  const [workerFilter, setWorkerFilter] = useState<string>('all')
  const selectedId = searchParams.get('id')

  const isSearching = query.trim().length > 0

  useEffect(() => {
    if (isSearching) setTab('all')
  }, [isSearching])

  useEffect(() => {
    if (!isMobile) setDetailOpen(true)
  }, [isMobile])

  useEffect(() => {
    setDetailTab('home')
    setExpandedHistoryId(selectedId)
  }, [selectedId])

  const filtered = useMemo(() => {
    let list = cars

    if (isSearching) {
      const q = query.trim().toLowerCase()
      list = list.filter((c) =>
        [c.make, c.model, c.plateNumber, c.customerName, c.serviceType, String(c.year)]
          .join(' ')
          .toLowerCase()
          .includes(q) ||
        c.plateNumber.replace(/\s/g, '').toUpperCase().includes(q.replace(/\s/g, '').toUpperCase()),
      )
    } else {
      list = list.filter((c) => c.status === tab)
    }

    if (workerFilter !== 'all') {
      list = list.filter((c) => c.assignedWorkerIds.includes(workerFilter))
    }

    return [...list].sort((a, b) => {
      switch (sortKey) {
        case 'started_asc': return a.startedAt.localeCompare(b.startedAt)
        case 'price_desc': return b.price - a.price
        case 'price_asc': return a.price - b.price
        case 'plate_asc': return a.plateNumber.localeCompare(b.plateNumber)
        default: return b.startedAt.localeCompare(a.startedAt)
      }
    })
  }, [cars, tab, query, isSearching, workerFilter, sortKey])

  const selected = useMemo(
    () => cars.find((c) => c.id === selectedId) ?? filtered[0],
    [cars, selectedId, filtered],
  )

  const plateHistory = useMemo(
    () => (selected ? findCarsByPlate(selected.plateNumber).sort((a, b) => b.startedAt.localeCompare(a.startedAt)) : []),
    [selected, findCarsByPlate, cars],
  )

  const getWorkerNames = (ids: string[]) =>
    ids.map((id) => workers.find((w) => w.id === id)?.name ?? '—').join(', ')

  const columns: TableColumn<Car>[] = [
    {
      key: 'car',
      label: 'Car',
      width: 180,
      render: (r) => (
        <span className="cars-page__car-name">
          {r.make} {r.model} ({r.year})
        </span>
      ),
    },
    { key: 'plateNumber', label: 'Plate', width: 110 },
    { key: 'customerName', label: 'Customer', width: 160, render: (r) => <PersonCell name={r.customerName} /> },
    { key: 'serviceType', label: 'Service', width: 160 },
    {
      key: 'assignedWorkerIds',
      label: 'Workers',
      width: 180,
      render: (r) => getWorkerNames(r.assignedWorkerIds),
    },
    { key: 'price', label: 'Price', width: 120, render: (r) => formatCurrency(r.price) },
    {
      key: 'status',
      label: 'Status',
      width: 120,
      render: (r) => (
        <StageBadge
          stage={r.status === 'in_progress' ? 'IN PROGRESS' : 'DONE'}
          colors={
            r.status === 'in_progress'
              ? { bg: 'var(--color-accent-orange-light)', text: 'var(--color-accent-orange)' }
              : { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' }
          }
        />
      ),
    },
  ]

  const openCar = (id: string, tabId: 'home' | 'history' = 'home') => {
    navigate(`/cars?id=${id}`)
    setDetailTab(tabId)
    setExpandedHistoryId(id)
    if (isMobile) setDetailOpen(true)
  }

  const handleSelect = (id: string) => openCar(id, 'home')

  const handleHistoryOpen = (id: string) => openCar(id, 'home')

  const handleMarkDone = (car: Car) => {
    updateCarStatus(car.id, 'done')
  }

  const handleReopen = (car: Car) => {
    updateCarStatus(car.id, 'in_progress')
  }

  const renderActions = (car: Car) =>
    car.status === 'in_progress' ? (
      <Button variant="primary" size="sm" onClick={() => handleMarkDone(car)}>
        Mark as done
      </Button>
    ) : (
      <Button variant="secondary" size="sm" onClick={() => handleReopen(car)}>
        Reopen job
      </Button>
    )

  const handleCreated = (car: Car) => {
    openCar(car.id, 'home')
    if (car.status === 'done') setTab('all')
  }

  return (
    <div className="object-page">
      <div className="object-page__card">
        <ViewBar
          title={isSearching ? 'Search results' : 'Cars'}
          icon={<IconCar size={16} stroke={1.5} style={{ color: '#1961ed' }} />}
          recordCount={filtered.length}
          onToggleDetail={() => setDetailOpen((o) => !o)}
          detailOpen={detailOpen}
          onNewRecord={() => setAddOpen(true)}
          newRecordLabel="Add car"
          filterActive={workerFilter !== 'all'}
          filterOptions={[
            { id: 'all', label: 'All workers', active: workerFilter === 'all', onClick: () => setWorkerFilter('all') },
            ...workers.filter((w) => w.active).map((w) => ({
              id: w.id,
              label: w.name,
              active: workerFilter === w.id,
              onClick: () => setWorkerFilter(w.id),
            })),
          ]}
          sortOptions={[
            { id: 'started_desc', label: 'Newest first', active: sortKey === 'started_desc', onClick: () => setSortKey('started_desc') },
            { id: 'started_asc', label: 'Oldest first', active: sortKey === 'started_asc', onClick: () => setSortKey('started_asc') },
            { id: 'price_desc', label: 'Price high → low', active: sortKey === 'price_desc', onClick: () => setSortKey('price_desc') },
            { id: 'price_asc', label: 'Price low → high', active: sortKey === 'price_asc', onClick: () => setSortKey('price_asc') },
            { id: 'plate_asc', label: 'Plate A → Z', active: sortKey === 'plate_asc', onClick: () => setSortKey('plate_asc') },
          ]}
        />

        {isSearching && (
          <div className="cars-page__search-banner">
            <IconSearch size={16} stroke={1.5} />
            <span>Showing all cars matching &quot;{query}&quot; — including serviced history</span>
            <button type="button" onClick={() => { clearQuery(); setTab('in_progress') }} aria-label="Clear search">
              <IconX size={14} stroke={1.5} />
            </button>
          </div>
        )}

        {!isSearching && (
          <div className="cars-page__tabs">
            <button
              type="button"
              className={`cars-page__tab ${tab === 'in_progress' ? 'cars-page__tab--active' : ''}`}
              onClick={() => setTab('in_progress')}
            >
              <IconTool size={14} stroke={1.5} />
              In progress
              <span className="cars-page__tab-count">
                {cars.filter((c) => c.status === 'in_progress').length}
              </span>
            </button>
            <button
              type="button"
              className={`cars-page__tab ${tab === 'done' ? 'cars-page__tab--active' : ''}`}
              onClick={() => setTab('done')}
            >
              <IconCheck size={14} stroke={1.5} />
              Done
              <span className="cars-page__tab-count">
                {cars.filter((c) => c.status === 'done').length}
              </span>
            </button>
          </div>
        )}

        <RecordTable
          columns={columns}
          records={filtered}
          selectedId={selected?.id}
          onSelect={handleSelect}
          emptyMessage={isSearching ? `No cars found for "${query}"` : 'No cars in this view'}
          mobileCard={{
            title: (r) => `${r.make} ${r.model}`,
            subtitle: (r) => `${r.plateNumber} · ${r.year}`,
            badge: (r) => (
              <StageBadge
                stage={r.status === 'in_progress' ? 'IN PROGRESS' : 'DONE'}
                colors={
                  r.status === 'in_progress'
                    ? { bg: 'var(--color-accent-orange-light)', text: 'var(--color-accent-orange)' }
                    : { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' }
                }
              />
            ),
            fields: [
              { label: 'Customer', render: (r) => r.customerName },
              { label: 'Service', render: (r) => r.serviceType },
              { label: 'Workers', render: (r) => getWorkerNames(r.assignedWorkerIds) },
              { label: 'Price', render: (r) => formatCurrency(r.price) },
            ],
          }}
        />
      </div>

      {detailOpen && selected && (
        <RecordDetail
          title={`${selected.make} ${selected.model}`}
          subtitle={selected.plateNumber}
          avatarName={selected.customerName}
          activeTab={detailTab}
          onTabChange={setDetailTab}
          onClose={() => setDetailOpen(false)}
          mobileOverlay={isMobile}
          tabs={[
            {
              id: 'home',
              label: 'Details',
              fields: buildCarFields(selected, getWorkerNames, renderActions(selected)),
            },
            {
              id: 'history',
              label: `History (${plateHistory.length})`,
              content: plateHistory.length === 0 ? (
                <p className="cars-page__history-empty">No other records for this plate</p>
              ) : (
                <ul className="cars-page__history-list">
                  {plateHistory.map((h) => {
                    const isExpanded = expandedHistoryId === h.id
                    const isCurrent = h.id === selected.id
                    return (
                      <li
                        key={h.id}
                        className={`history-card ${isCurrent ? 'history-card--current' : ''} ${isExpanded ? 'history-card--expanded' : ''}`}
                      >
                        <button
                          type="button"
                          className="history-card__header"
                          onClick={() => setExpandedHistoryId(isExpanded ? null : h.id)}
                        >
                          <div className="history-card__header-main">
                            <strong>{h.serviceType}</strong>
                            <StageBadge
                              stage={h.status === 'in_progress' ? 'IN PROGRESS' : 'DONE'}
                              colors={
                                h.status === 'in_progress'
                                  ? { bg: 'var(--color-accent-orange-light)', text: 'var(--color-accent-orange)' }
                                  : { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' }
                              }
                            />
                          </div>
                          <div className="history-card__header-meta">
                            <span>{formatCurrency(h.price)}</span>
                            <span>{h.status === 'done' ? h.completedAt : h.startedAt}</span>
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="history-card__body">
                            <div className="history-card__grid">
                              <div><span>Customer</span><strong>{h.customerName}</strong></div>
                              <div><span>Phone</span><strong>{h.customerPhone}</strong></div>
                              <div><span>Workers</span><strong>{getWorkerNames(h.assignedWorkerIds)}</strong></div>
                              <div><span>Started</span><strong>{h.startedAt}</strong></div>
                              <div><span>Completed</span><strong>{h.completedAt ?? '—'}</strong></div>
                              <div><span>Price</span><strong>{formatCurrency(h.price)}</strong></div>
                            </div>
                            {h.notes && (
                              <div className="history-card__notes">
                                <span>Notes</span>
                                <p>{h.notes}</p>
                              </div>
                            )}
                            {!isCurrent && (
                              <Button variant="primary" size="sm" onClick={() => handleHistoryOpen(h.id)}>
                                Open full record
                              </Button>
                            )}
                            {isCurrent && (
                              <p className="history-card__current-label">Currently viewing this record</p>
                            )}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              ),
            },
          ]}
        />
      )}

      {addOpen && (
        <AddCarModal
          onClose={() => setAddOpen(false)}
          onCreated={handleCreated}
        />
      )}
    </div>
  )
}
