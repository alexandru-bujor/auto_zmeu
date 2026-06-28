import { IconChevronRight, IconGripVertical, IconPlus } from '@tabler/icons-react'
import { formatNumber } from '../../data/initialData'
import { Avatar } from '../ui/Avatar'
import './RecordTable.css'

export type TableColumn<T> = {
  key: string
  label: string
  width: number
  render?: (record: T) => React.ReactNode
  mobileHidden?: boolean
}

export type MobileCardConfig<T> = {
  title: (record: T) => React.ReactNode
  subtitle?: (record: T) => React.ReactNode
  badge?: (record: T) => React.ReactNode
  fields: { label: string; render: (record: T) => React.ReactNode }[]
}

type RecordTableProps<T extends { id: string }> = {
  columns: TableColumn<T>[]
  records: T[]
  selectedId?: string | null
  onSelect?: (id: string) => void
  selectedRows?: Set<string>
  onToggleRow?: (id: string) => void
  onToggleAll?: () => void
  footerLabel?: string
  footerValue?: string | number
  mobileCard?: MobileCardConfig<T>
  emptyMessage?: string
}

export function RecordTable<T extends { id: string }>({
  columns,
  records,
  selectedId,
  onSelect,
  selectedRows = new Set(),
  onToggleRow,
  onToggleAll,
  footerLabel,
  footerValue,
  mobileCard,
  emptyMessage = 'No records found',
}: RecordTableProps<T>) {
  const allSelected = records.length > 0 && records.every((r) => selectedRows.has(r.id))

  const renderCell = (record: T, col: TableColumn<T>) =>
    col.render ? col.render(record) : String((record as Record<string, unknown>)[col.key] ?? '')

  if (records.length === 0) {
    return (
      <div className="record-table record-table--empty">
        <p>{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="record-table">
      {/* Desktop table */}
      <div className="record-table__desktop">
        <div className="record-table__scroll">
          <div className="record-table__header">
            <div className="record-table__drag-col" />
            {onToggleAll && (
              <div className="record-table__checkbox-col">
                <input
                  type="checkbox"
                  className="record-table__checkbox"
                  checked={allSelected}
                  onChange={onToggleAll}
                  aria-label="Select all"
                />
              </div>
            )}
            {columns.map((col) => (
              <div key={col.key} className="record-table__header-cell" style={{ width: col.width }}>
                <span>{col.label}</span>
              </div>
            ))}
            <div className="record-table__add-col">
              <IconPlus size={14} stroke={1.5} />
            </div>
          </div>

          <div className="record-table__body">
            {records.map((record) => (
              <div
                key={record.id}
                className={`record-table__row ${selectedId === record.id ? 'record-table__row--selected' : ''}`}
                onClick={() => onSelect?.(record.id)}
                role="row"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelect?.(record.id)}
              >
                <div className="record-table__drag-col">
                  <IconGripVertical size={14} stroke={1.5} className="record-table__grip" />
                </div>
                {onToggleRow && (
                  <div className="record-table__checkbox-col" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="record-table__checkbox"
                      checked={selectedRows.has(record.id)}
                      onChange={() => onToggleRow(record.id)}
                      aria-label={`Select ${record.id}`}
                    />
                  </div>
                )}
                {columns.map((col) => (
                  <div key={col.key} className="record-table__cell" style={{ width: col.width }}>
                    {renderCell(record, col)}
                  </div>
                ))}
                <div className="record-table__add-col" />
              </div>
            ))}
          </div>

          {footerLabel && (
            <div className="record-table__footer">
              {onToggleAll && <div className="record-table__checkbox-col" />}
              <div className="record-table__footer-cell" style={{ width: columns[0]?.width ?? 200 }}>
                <span className="record-table__footer-label">{footerLabel}</span>
                <span className="record-table__footer-value">
                  {typeof footerValue === 'number' ? formatNumber(footerValue) : footerValue}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile cards */}
      {mobileCard && (
        <div className="record-table__mobile">
          {records.map((record) => (
            <button
              key={record.id}
              type="button"
              className={`record-card ${selectedId === record.id ? 'record-card--selected' : ''}`}
              onClick={() => onSelect?.(record.id)}
            >
              <div className="record-card__header">
                <div className="record-card__title-wrap">
                  <div className="record-card__title">{mobileCard.title(record)}</div>
                  {mobileCard.subtitle && (
                    <div className="record-card__subtitle">{mobileCard.subtitle(record)}</div>
                  )}
                </div>
                <div className="record-card__header-right">
                  {mobileCard.badge?.(record)}
                  <IconChevronRight size={18} stroke={1.5} className="record-card__chevron" />
                </div>
              </div>
              <div className="record-card__fields">
                {mobileCard.fields.map((field) => (
                  <div key={field.label} className="record-card__field">
                    <span className="record-card__field-label">{field.label}</span>
                    <span className="record-card__field-value">{field.render(record)}</span>
                  </div>
                ))}
              </div>
            </button>
          ))}

          {footerLabel && (
            <div className="record-card record-card--footer">
              <span>{footerLabel}</span>
              <strong>{typeof footerValue === 'number' ? formatNumber(footerValue) : footerValue}</strong>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function PersonCell({ name }: { name: string }) {
  return (
    <div className="record-table__person-cell">
      <Avatar name={name} size="sm" />
      <span>{name}</span>
    </div>
  )
}

export function DomainCell({ domain }: { domain: string }) {
  return (
    <a href={`https://${domain}`} className="record-table__link" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
      {domain}
    </a>
  )
}

export function StageBadge({ stage, colors }: { stage: string; colors: { bg: string; text: string } }) {
  return (
    <span className="record-table__badge" style={{ background: colors.bg, color: colors.text }}>
      {stage}
    </span>
  )
}
