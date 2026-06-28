import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Car } from '../types'

type SearchContextType = {
  query: string
  setQuery: (q: string) => void
  clearQuery: () => void
  searchCars: (cars: Car[]) => Car[]
}

const SearchContext = createContext<SearchContextType | null>(null)

export function normalizePlate(plate: string): string {
  return plate.replace(/\s+/g, '').toUpperCase()
}

export function carMatchesQuery(car: Car, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    car.make,
    car.model,
    car.plateNumber,
    car.customerName,
    car.customerPhone,
    car.serviceType,
    String(car.year),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(q) || normalizePlate(car.plateNumber).includes(normalizePlate(q))
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (query.trim() && !location.pathname.startsWith('/cars')) {
      navigate('/cars')
    }
  }, [query, location.pathname, navigate])

  const searchCars = (cars: Car[]) => {
    if (!query.trim()) return cars
    return cars.filter((car) => carMatchesQuery(car, query))
  }

  const value = useMemo(
    () => ({ query, setQuery, clearQuery: () => setQuery(''), searchCars }),
    [query],
  )

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}
