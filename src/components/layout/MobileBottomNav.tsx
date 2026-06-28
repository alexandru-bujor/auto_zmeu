import { NavLink } from 'react-router-dom'
import {
  IconCar,
  IconCash,
  IconChartBar,
  IconInbox,
  IconUsers,
} from '@tabler/icons-react'
import './MobileBottomNav.css'

const NAV_ITEMS = [
  { path: '/cars', label: 'Cars', icon: IconCar },
  { path: '/workers', label: 'Workers', icon: IconUsers },
  { path: '/statistics', label: 'Stats', icon: IconChartBar },
  { path: '/requests', label: 'Requests', icon: IconInbox },
  { path: '/payouts', label: 'Payouts', icon: IconCash },
]

export function MobileBottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) => `bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
        >
          <Icon size={22} stroke={1.5} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
