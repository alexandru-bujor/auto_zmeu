import { IconSearch } from '@tabler/icons-react'
import './SearchInput.css'

type SearchInputProps = {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onFocus?: () => void
  compact?: boolean
}

export function SearchInput({
  placeholder = 'Search...',
  value = '',
  onChange,
  onFocus,
  compact = false,
}: SearchInputProps) {
  return (
    <div className={`search-input ${compact ? 'search-input--compact' : ''}`}>
      <IconSearch size={16} stroke={1.5} className="search-input__icon" aria-hidden="true" />
      <input
        type="text"
        className="search-input__field"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
      />
      {!compact && (
        <kbd className="search-input__shortcut">/</kbd>
      )}
    </div>
  )
}
