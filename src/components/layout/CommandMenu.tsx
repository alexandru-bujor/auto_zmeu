import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconCar,
  IconCash,
  IconChartBar,
  IconInbox,
  IconSearch,
  IconUsers,
} from '@tabler/icons-react'
import { useCrm } from '../../context/CrmContext'
import { useSearch } from '../../context/SearchContext'
import { useAnimatedClose, useBodyScrollLock, useEscapeClose } from '../../hooks/useAnimatedClose'
import './CommandMenu.css'

type CommandMenuProps = {
  onClose: () => void
}

const QUICK_NAV = [
  { label: 'Cars', path: '/cars', icon: IconCar },
  { label: 'Workers', path: '/workers', icon: IconUsers },
  { label: 'Statistics', path: '/statistics', icon: IconChartBar },
  { label: 'Requests', path: '/requests', icon: IconInbox },
  { label: 'Payouts', path: '/payouts', icon: IconCash },
]

export function CommandMenu({ onClose }: CommandMenuProps) {
  const [query, setQueryLocal] = useState('')
  const { setQuery } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { cars, workers, requests } = useCrm()
  const { visible, closing, close } = useAnimatedClose(onClose, 240)

  useBodyScrollLock(true)
  useEscapeClose(close)

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    return () => window.clearTimeout(timer)
  }, [])

  const q = query.toLowerCase()

  const carResults = cars
    .filter((c) =>
      `${c.make} ${c.model} ${c.plateNumber} ${c.customerName}`.toLowerCase().includes(q),
    )
    .slice(0, 5)
    .map((c) => ({
      label: `${c.make} ${c.model} — ${c.plateNumber}`,
      sub: `${c.customerName} · ${c.status === 'done' ? 'Serviced' : 'In shop'}`,
      path: `/cars?id=${c.id}`,
      searchTerm: c.plateNumber,
      icon: IconCar,
    }))

  const workerResults = workers
    .filter((w) => w.name.toLowerCase().includes(q) || w.role.toLowerCase().includes(q))
    .slice(0, 5)
    .map((w) => ({
      label: w.name,
      sub: w.role,
      path: `/workers?id=${w.id}`,
      icon: IconUsers,
    }))

  const requestResults = requests
    .filter((r) =>
      `${r.customerName} ${r.carDescription} ${r.serviceNeeded}`.toLowerCase().includes(q),
    )
    .slice(0, 5)
    .map((r) => ({
      label: r.customerName,
      sub: r.serviceNeeded,
      path: `/requests?id=${r.id}`,
      icon: IconInbox,
    }))

  const filteredNav = q
    ? QUICK_NAV.filter((item) => item.label.toLowerCase().includes(q))
    : QUICK_NAV

  const allRecords = [...carResults, ...workerResults, ...requestResults]

  const handleSelect = (path: string, searchTerm?: string) => {
    if (searchTerm) setQuery(searchTerm)
    navigate(path)
    close()
  }

  return (
    <div
      className={`command-menu-overlay ${visible ? 'command-menu-overlay--visible' : ''} ${closing ? 'command-menu-overlay--closing' : ''}`}
      onClick={close}
      role="presentation"
    >
      <div
        className={`command-menu ${visible ? 'command-menu--visible' : ''} ${closing ? 'command-menu--closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Command menu"
      >
        <div className="command-menu__input-wrap">
          <IconSearch size={18} stroke={1.5} className="command-menu__search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="command-menu__input"
            placeholder="Search cars, workers, requests..."
            value={query}
            onChange={(e) => setQueryLocal(e.target.value)}
          />
        </div>

        <div className="command-menu__results">
          {filteredNav.length > 0 && (
            <div className="command-menu__group">
              <div className="command-menu__group-label">Navigation</div>
              {filteredNav.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  className="command-menu__item"
                  onClick={() => handleSelect(item.path)}
                >
                  <item.icon size={16} stroke={1.5} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {allRecords.length > 0 && (
            <div className="command-menu__group">
              <div className="command-menu__group-label">Records</div>
              {allRecords.map((item) => (
                <button
                  key={`${item.path}-${item.label}`}
                  type="button"
                  className="command-menu__item"
                  onClick={() => handleSelect(item.path, 'searchTerm' in item ? (item.searchTerm as string) : undefined)}
                >
                  <item.icon size={16} stroke={1.5} />
                  <span className="command-menu__item-label">{item.label}</span>
                  <span className="command-menu__item-sub">{item.sub}</span>
                </button>
              ))}
            </div>
          )}

          {q && allRecords.length === 0 && filteredNav.length === 0 && (
            <div className="command-menu__empty">No results found</div>
          )}
        </div>
      </div>
    </div>
  )
}
