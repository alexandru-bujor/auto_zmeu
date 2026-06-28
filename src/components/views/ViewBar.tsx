import {
  IconChevronDown,
  IconFilter,
  IconLayoutSidebarRight,
  IconPlus,
  IconSortAscending,
} from '@tabler/icons-react'
import { Button } from '../ui/Button'
import { DropdownMenu } from '../ui/DropdownMenu'
import './ViewBar.css'

type ViewBarProps = {
  title: string
  icon: React.ReactNode
  recordCount: number
  onToggleDetail?: () => void
  detailOpen?: boolean
  onNewRecord?: () => void
  newRecordLabel?: string
  sortOptions?: { id: string; label: string; active: boolean; onClick: () => void }[]
  filterOptions?: { id: string; label: string; active: boolean; onClick: () => void }[]
  filterActive?: boolean
}

export function ViewBar({
  title,
  icon,
  recordCount,
  onToggleDetail,
  detailOpen,
  onNewRecord,
  newRecordLabel = 'New record',
  sortOptions,
  filterOptions,
  filterActive,
}: ViewBarProps) {
  const activeSort = sortOptions?.find((o) => o.active)?.label ?? 'Sort'
  const activeFilter = filterOptions?.find((o) => o.active && o.id !== 'all')?.label

  return (
    <div className="view-bar">
      <div className="view-bar__left">
        <div className="view-bar__title-group">
          <span className="view-bar__icon">{icon}</span>
          <button type="button" className="view-bar__title-btn">
            <span className="view-bar__title">{title}</span>
            <IconChevronDown size={14} stroke={1.5} />
          </button>
        </div>
        <span className="view-bar__count">{recordCount}</span>
      </div>

      <div className="view-bar__actions">
        {filterOptions && filterOptions.length > 0 && (
          <DropdownMenu
            label={activeFilter ?? 'Filter'}
            icon={<IconFilter size={16} stroke={1.5} />}
            items={filterOptions}
            active={filterActive}
          />
        )}
        {sortOptions && sortOptions.length > 0 && (
          <DropdownMenu
            label={activeSort}
            icon={<IconSortAscending size={16} stroke={1.5} />}
            items={sortOptions}
          />
        )}
        {onNewRecord && (
          <Button
            variant="secondary"
            size="sm"
            icon={<IconPlus size={16} stroke={1.5} />}
            onClick={onNewRecord}
          >
            <span className="view-bar__new-label">{newRecordLabel}</span>
          </Button>
        )}
        {onToggleDetail && (
          <button
            type="button"
            className={`view-bar__panel-btn ${detailOpen ? 'view-bar__panel-btn--active' : ''}`}
            onClick={onToggleDetail}
            aria-label="Toggle detail panel"
          >
            <IconLayoutSidebarRight size={16} stroke={1.5} />
          </button>
        )}
      </div>
    </div>
  )
}
