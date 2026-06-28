import { useEffect, useRef, useState, type ReactNode } from 'react'
import { IconX } from '@tabler/icons-react'
import { useAnimatedClose, useBodyScrollLock, useEscapeClose } from '../../hooks/useAnimatedClose'
import './DropdownMenu.css'

type DropdownItem = {
  id: string
  label: string
  active?: boolean
  onClick: () => void
}

type DropdownMenuProps = {
  label: string
  icon?: ReactNode
  items: DropdownItem[]
  active?: boolean
}

export function DropdownMenu({ label, icon, items, active }: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      const frame = requestAnimationFrame(() => setMenuVisible(true))
      return () => cancelAnimationFrame(frame)
    }
    setMenuVisible(false)
  }, [open])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="dropdown" ref={ref}>
      <button
        type="button"
        className={`dropdown__trigger ${active ? 'dropdown__trigger--active' : ''} ${open ? 'dropdown__trigger--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {icon}
        <span>{label}</span>
      </button>
      {open && (
        <div className={`dropdown__menu ${menuVisible ? 'dropdown__menu--visible' : ''}`}>
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`dropdown__item ${item.active ? 'dropdown__item--active' : ''}`}
              style={{ animationDelay: `${index * 30}ms` }}
              onClick={() => {
                item.onClick()
                setOpen(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

type FilterPanelProps = {
  title: string
  onClose: () => void
  children: ReactNode
  onApply: () => void
  onClear: () => void
}

export function FilterPanel({ title, onClose, children, onApply, onClear }: FilterPanelProps) {
  const { visible, closing, close } = useAnimatedClose(onClose)
  useBodyScrollLock(true)
  useEscapeClose(close)

  return (
    <div
      className={`filter-panel-overlay ${visible ? 'filter-panel-overlay--visible' : ''} ${closing ? 'filter-panel-overlay--closing' : ''}`}
      onClick={close}
      role="presentation"
    >
      <div
        className={`filter-panel ${visible ? 'filter-panel--visible' : ''} ${closing ? 'filter-panel--closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
      >
        <div className="filter-panel__handle" aria-hidden="true" />
        <div className="filter-panel__header">
          <h3>{title}</h3>
          <button type="button" className="filter-panel__close" onClick={close} aria-label="Close">
            <IconX size={16} stroke={1.5} />
          </button>
        </div>
        <div className="filter-panel__body">{children}</div>
        <div className="filter-panel__footer">
          <button type="button" className="filter-panel__btn filter-panel__btn--ghost" onClick={onClear}>
            Clear
          </button>
          <button type="button" className="filter-panel__btn filter-panel__btn--primary" onClick={onApply}>
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
