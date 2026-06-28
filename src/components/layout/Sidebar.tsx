import { NavLink } from 'react-router-dom'
import {
  IconCar,
  IconChartBar,
  IconChevronDown,
  IconCash,
  IconInbox,
  IconSettings,
  IconUsers,
  IconSearch,
} from '@tabler/icons-react'
import { WORKSPACE } from '../../data/initialData'
import { useSearch } from '../../context/SearchContext'
import { SearchInput } from '../ui/SearchInput'
import './Sidebar.css'

const NAV_ITEMS = [
  { path: '/cars', label: 'Cars', icon: IconCar, color: '#1961ed' },
  { path: '/workers', label: 'Workers', icon: IconUsers, color: '#7c3aed' },
  { path: '/statistics', label: 'Statistics', icon: IconChartBar, color: '#0891b2' },
  { path: '/requests', label: 'Requests', icon: IconInbox, color: '#d97706' },
  { path: '/payouts', label: 'Payouts', icon: IconCash, color: '#3e8f68' },
]

type SidebarProps = {
  onSearchFocus?: () => void
}

export function Sidebar({ onSearchFocus }: SidebarProps) {
  const { query, setQuery } = useSearch()

  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <button type="button" className="sidebar__workspace" aria-label="Switch workspace">
          <img src={WORKSPACE.logo} alt="" className="sidebar__workspace-logo" />
          <span className="sidebar__workspace-name">{WORKSPACE.name}</span>
          <IconChevronDown size={14} stroke={1.5} aria-hidden="true" />
        </button>
        <NavLink to="/settings" className="sidebar__settings-btn" aria-label="Settings">
          <IconSettings size={16} stroke={1.5} />
        </NavLink>
      </div>

      <div className="sidebar__search">
        <SearchInput
          placeholder="Search cars..."
          compact
          value={query}
          onChange={setQuery}
          onFocus={onSearchFocus}
        />
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__section">
          <div className="sidebar__section-label">Service</div>
          {NAV_ITEMS.map(({ path, label, icon: Icon, color }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
              }
            >
              <span className="sidebar__item-icon" style={{ color }}>
                <Icon size={16} stroke={1.5} />
              </span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="sidebar__footer">
        <button type="button" className="sidebar__command-btn" onClick={onSearchFocus}>
          <IconSearch size={14} stroke={1.5} />
          <span>Command menu</span>
          <kbd>⌘K</kbd>
        </button>
      </div>
    </aside>
  )
}
