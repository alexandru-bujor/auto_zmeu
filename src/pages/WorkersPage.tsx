import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { IconUsers } from '@tabler/icons-react'
import { useCrm } from '../context/CrmContext'
import { formatCurrency } from '../data/initialData'
import { ViewBar } from '../components/views/ViewBar'
import { RecordTable, PersonCell, StageBadge, type TableColumn } from '../components/views/RecordTable'
import { RecordDetail } from '../components/views/RecordDetail'
import { AddWorkerModal } from '../components/forms/AddWorkerModal'
import type { Worker } from '../types'
import { useIsMobile } from '../hooks/useIsMobile'
import './ObjectPage.css'

type SortKey = 'name_asc' | 'rate_desc' | 'rate_asc'

export function WorkersPage() {
  const { workers, getWorkerPayoutSummary } = useCrm()
  const isMobile = useIsMobile()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [detailOpen, setDetailOpen] = useState(!isMobile)
  const [addOpen, setAddOpen] = useState(false)
  const [sortKey, setSortKey] = useState<SortKey>('name_asc')
  const [roleFilter, setRoleFilter] = useState('all')
  const selectedId = searchParams.get('id')

  const roles = useMemo(() => [...new Set(workers.map((w) => w.role))], [workers])

  const sorted = useMemo(() => {
    let list = workers
    if (roleFilter !== 'all') list = list.filter((w) => w.role === roleFilter)
    return [...list].sort((a, b) => {
      if (sortKey === 'rate_desc') return b.rate - a.rate
      if (sortKey === 'rate_asc') return a.rate - b.rate
      return a.name.localeCompare(b.name)
    })
  }, [workers, sortKey, roleFilter])

  const selected = useMemo(
    () => workers.find((w) => w.id === selectedId) ?? sorted[0],
    [workers, selectedId, sorted],
  )

  const columns: TableColumn<Worker>[] = [
    { key: 'name', label: 'Name', width: 180, render: (r) => <PersonCell name={r.name} /> },
    { key: 'role', label: 'Role', width: 140 },
    { key: 'phone', label: 'Phone', width: 140 },
    {
      key: 'payPeriod',
      label: 'Pay period',
      width: 120,
      render: (r) => r.payPeriod.charAt(0).toUpperCase() + r.payPeriod.slice(1),
    },
    { key: 'rate', label: 'Rate', width: 120, render: (r) => formatCurrency(r.rate) },
    {
      key: 'active',
      label: 'Status',
      width: 100,
      render: (r) => (
        <StageBadge
          stage={r.active ? 'ACTIVE' : 'INACTIVE'}
          colors={
            r.active
              ? { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' }
              : { bg: 'var(--color-bg-tertiary)', text: 'var(--color-text-tertiary)' }
          }
        />
      ),
    },
  ]

  const handleSelect = (id: string) => {
    navigate(`/workers?id=${id}`)
    if (isMobile) setDetailOpen(true)
  }

  const summary = selected ? getWorkerPayoutSummary(selected.id) : null

  return (
    <div className="object-page">
      <div className="object-page__card">
        <ViewBar
          title="Workers"
          icon={<IconUsers size={16} stroke={1.5} style={{ color: '#7c3aed' }} />}
          recordCount={sorted.length}
          onToggleDetail={() => setDetailOpen((o) => !o)}
          detailOpen={detailOpen}
          onNewRecord={() => setAddOpen(true)}
          newRecordLabel="Add worker"
          filterActive={roleFilter !== 'all'}
          filterOptions={[
            { id: 'all', label: 'All roles', active: roleFilter === 'all', onClick: () => setRoleFilter('all') },
            ...roles.map((role) => ({
              id: role,
              label: role,
              active: roleFilter === role,
              onClick: () => setRoleFilter(role),
            })),
          ]}
          sortOptions={[
            { id: 'name_asc', label: 'Name A → Z', active: sortKey === 'name_asc', onClick: () => setSortKey('name_asc') },
            { id: 'rate_desc', label: 'Rate high → low', active: sortKey === 'rate_desc', onClick: () => setSortKey('rate_desc') },
            { id: 'rate_asc', label: 'Rate low → high', active: sortKey === 'rate_asc', onClick: () => setSortKey('rate_asc') },
          ]}
        />
        <RecordTable
          columns={columns}
          records={sorted}
          selectedId={selected?.id}
          onSelect={handleSelect}
          mobileCard={{
            title: (r) => r.name,
            subtitle: (r) => r.role,
            badge: (r) => (
              <StageBadge
                stage={r.active ? 'ACTIVE' : 'INACTIVE'}
                colors={
                  r.active
                    ? { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' }
                    : { bg: 'var(--color-bg-tertiary)', text: 'var(--color-text-tertiary)' }
                }
              />
            ),
            fields: [
              { label: 'Phone', render: (r) => r.phone },
              { label: 'Pay period', render: (r) => r.payPeriod.charAt(0).toUpperCase() + r.payPeriod.slice(1) },
              { label: 'Rate', render: (r) => formatCurrency(r.rate) },
            ],
          }}
        />
      </div>

      {detailOpen && selected && summary && (
        <RecordDetail
          title={selected.name}
          subtitle={selected.role}
          avatarName={selected.name}
          onClose={() => setDetailOpen(false)}
          mobileOverlay={isMobile}
          fields={[
            { label: 'Phone', value: selected.phone },
            { label: 'Pay period', value: selected.payPeriod },
            { label: 'Rate', value: formatCurrency(selected.rate) },
            { label: 'Total earned', value: formatCurrency(summary.earned) },
            { label: 'Advance payments', value: formatCurrency(summary.advances) },
            { label: 'Already paid', value: formatCurrency(summary.paid) },
            {
              label: 'Remaining',
              value: (
                <strong style={{ color: summary.remaining > 0 ? 'var(--color-accent-orange)' : 'var(--color-accent-green)' }}>
                  {formatCurrency(Math.max(0, summary.remaining))}
                </strong>
              ),
            },
          ]}
        />
      )}

      {addOpen && <AddWorkerModal onClose={() => setAddOpen(false)} />}
    </div>
  )
}
