import { NavLink } from 'react-router-dom'
import { IconSettings } from '@tabler/icons-react'
import { WORKSPACE } from '../../data/initialData'
import { useSearch } from '../../context/SearchContext'
import { SearchInput } from '../ui/SearchInput'
import './MobileTopBar.css'

type MobileTopBarProps = {
  onSearchFocus?: () => void
}

export function MobileTopBar({ onSearchFocus }: MobileTopBarProps) {
  const { query, setQuery } = useSearch()

  return (
    <header className="mobile-top-bar">
      <div className="mobile-top-bar__row">
        <div className="mobile-top-bar__brand">
          <img src={WORKSPACE.logo} alt="" className="mobile-top-bar__logo" />
          <span className="mobile-top-bar__name">{WORKSPACE.name}</span>
        </div>
        <NavLink to="/settings" className="mobile-top-bar__settings" aria-label="Settings">
          <IconSettings size={20} stroke={1.5} />
        </NavLink>
      </div>
      <div className="mobile-top-bar__search">
        <SearchInput
          placeholder="Search plate, car, customer..."
          compact
          value={query}
          onChange={setQuery}
          onFocus={onSearchFocus}
        />
      </div>
    </header>
  )
}
