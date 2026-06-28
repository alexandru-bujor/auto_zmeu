import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconInbox } from '@tabler/icons-react'
import { useCrm } from '../context/CrmContext'
import {
  REQUEST_STATUS_COLORS,
  REQUEST_STATUS_LABELS,
} from '../data/initialData'
import { ViewBar } from '../components/views/ViewBar'
import { RecordTable, PersonCell, StageBadge, type TableColumn } from '../components/views/RecordTable'
import { RecordDetail } from '../components/views/RecordDetail'
import { Button } from '../components/ui/Button'
import { AddRequestModal } from '../components/forms/AddRequestModal'
import type { ServiceRequest } from '../types'
import { useIsMobile } from '../hooks/useIsMobile'
import './ObjectPage.css'

type StatusFilter = 'all' | ServiceRequest['status']

export function RequestsPage() {
  const { requests, updateRequestStatus, convertRequestToCar } = useCrm()
  const isMobile = useIsMobile()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [detailOpen, setDetailOpen] = useState(!isMobile)
  const [addOpen, setAddOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const selectedId = searchParams.get('id')

  const sorted = useMemo(() => {
    let list = [...requests]
    if (statusFilter !== 'all') list = list.filter((r) => r.status === statusFilter)
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [requests, statusFilter])

  const selected = useMemo(
    () => requests.find((r) => r.id === selectedId) ?? sorted[0],
    [requests, selectedId, sorted],
  )

  const columns: TableColumn<ServiceRequest>[] = [
    { key: 'customerName', label: 'Customer', width: 160, render: (r) => <PersonCell name={r.customerName} /> },
    { key: 'phone', label: 'Phone', width: 130 },
    { key: 'carDescription', label: 'Car', width: 200 },
    { key: 'serviceNeeded', label: 'Service needed', width: 180 },
    {
      key: 'status',
      label: 'Status',
      width: 120,
      render: (r) => (
        <StageBadge
          stage={REQUEST_STATUS_LABELS[r.status].toUpperCase()}
          colors={REQUEST_STATUS_COLORS[r.status]}
        />
      ),
    },
    { key: 'createdAt', label: 'Date', width: 120 },
  ]

  const handleSelect = (id: string) => {
    navigate(`/requests?id=${id}`)
    if (isMobile) setDetailOpen(true)
  }

  const handleConvert = () => {
    if (!selected) return
    const car = convertRequestToCar(selected.id)
    if (car) navigate(`/cars?id=${car.id}`)
  }

  return (
    <div className="object-page">
      <div className="object-page__card">
        <ViewBar
          title="Requests"
          icon={<IconInbox size={16} stroke={1.5} style={{ color: '#d97706' }} />}
          recordCount={sorted.length}
          onToggleDetail={() => setDetailOpen((o) => !o)}
          detailOpen={detailOpen}
          onNewRecord={() => setAddOpen(true)}
          newRecordLabel="New request"
          filterActive={statusFilter !== 'all'}
          filterOptions={[
            { id: 'all', label: 'All statuses', active: statusFilter === 'all', onClick: () => setStatusFilter('all') },
            ...(['pending', 'accepted', 'rejected', 'converted'] as const).map((s) => ({
              id: s,
              label: REQUEST_STATUS_LABELS[s],
              active: statusFilter === s,
              onClick: () => setStatusFilter(s),
            })),
          ]}
        />
        <RecordTable
          columns={columns}
          records={sorted}
          selectedId={selected?.id}
          onSelect={handleSelect}
          mobileCard={{
            title: (r) => r.customerName,
            subtitle: (r) => r.carDescription,
            badge: (r) => (
              <StageBadge
                stage={REQUEST_STATUS_LABELS[r.status].toUpperCase()}
                colors={REQUEST_STATUS_COLORS[r.status]}
              />
            ),
            fields: [
              { label: 'Phone', render: (r) => r.phone },
              { label: 'Service', render: (r) => r.serviceNeeded },
              { label: 'Date', render: (r) => r.createdAt },
            ],
          }}
        />
      </div>

      {detailOpen && selected && (
        <RecordDetail
          title={selected.customerName}
          subtitle={selected.carDescription}
          avatarName={selected.customerName}
          onClose={() => setDetailOpen(false)}
          mobileOverlay={isMobile}
          fields={[
            { label: 'Phone', value: selected.phone },
            { label: 'Car', value: selected.carDescription },
            { label: 'Service', value: selected.serviceNeeded },
            { label: 'Status', value: REQUEST_STATUS_LABELS[selected.status] },
            { label: 'Date', value: selected.createdAt },
            { label: 'Notes', value: selected.notes ?? '—' },
            {
              label: 'Actions',
              value: selected.status === 'pending' ? (
                <div className="record-detail__actions">
                  <Button variant="primary" size="sm" onClick={() => updateRequestStatus(selected.id, 'accepted')}>
                    Accept
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => updateRequestStatus(selected.id, 'rejected')}>
                    Reject
                  </Button>
                </div>
              ) : selected.status === 'accepted' ? (
                <Button variant="primary" size="sm" onClick={handleConvert}>
                  Convert to job
                </Button>
              ) : selected.status === 'converted' ? (
                <Button variant="secondary" size="sm" onClick={() => navigate('/cars')}>
                  View cars
                </Button>
              ) : '—',
            },
          ]}
        />
      )}

      {addOpen && <AddRequestModal onClose={() => setAddOpen(false)} />}
    </div>
  )
}
