import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  INITIAL_CARS,
  INITIAL_PAYOUTS,
  INITIAL_REQUESTS,
  INITIAL_WORKERS,
} from '../data/initialData'
import { carMatchesQuery, normalizePlate } from './SearchContext'
import type { Car, CarStatus, PayoutEntry, PayoutType, ServiceRequest, Worker } from '../types'

type CrmContextType = {
  cars: Car[]
  workers: Worker[]
  requests: ServiceRequest[]
  payouts: PayoutEntry[]
  addCar: (car: Omit<Car, 'id'>) => Car
  updateCarStatus: (id: string, status: CarStatus) => void
  addWorker: (worker: Omit<Worker, 'id'>) => Worker
  addRequest: (request: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => ServiceRequest
  updateRequestStatus: (id: string, status: ServiceRequest['status']) => void
  convertRequestToCar: (requestId: string) => Car | null
  addPayout: (entry: Omit<PayoutEntry, 'id'>) => void
  findCarsByPlate: (plate: string) => Car[]
  searchCars: (query: string) => Car[]
  getWorkerPayoutSummary: (workerId: string) => {
    earned: number
    advances: number
    paid: number
    remaining: number
  }
  stats: {
    carsInProgress: number
    carsDone: number
    activeWorkers: number
    pendingRequests: number
    totalRevenue: number
    totalRemainingPayouts: number
  }
}

const CrmContext = createContext<CrmContextType | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : fallback
  } catch {
    return fallback
  }
}

function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data))
}

function summarizePayouts(payouts: PayoutEntry[], workerId: string) {
  const workerEntries = payouts.filter((p) => p.workerId === workerId)
  const earned = workerEntries.filter((p) => p.type === 'earning').reduce((s, p) => s + p.amount, 0)
  const advances = workerEntries.filter((p) => p.type === 'advance').reduce((s, p) => s + p.amount, 0)
  const paid = workerEntries.filter((p) => p.type === 'payment').reduce((s, p) => s + p.amount, 0)
  const remaining = earned - advances - paid
  return { earned, advances, paid, remaining }
}

export function CrmProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<Car[]>(() => load('crm_cars', INITIAL_CARS))
  const [workers, setWorkers] = useState<Worker[]>(() => load('crm_workers', INITIAL_WORKERS))
  const [requests, setRequests] = useState<ServiceRequest[]>(() => load('crm_requests', INITIAL_REQUESTS))
  const [payouts, setPayouts] = useState<PayoutEntry[]>(() => load('crm_payouts', INITIAL_PAYOUTS))

  const addCar = (car: Omit<Car, 'id'>) => {
    const newCar: Car = { ...car, id: `c${Date.now()}` }
    setCars((prev) => {
      const next = [newCar, ...prev]
      save('crm_cars', next)
      return next
    })
    return newCar
  }

  const updateCarStatus = (id: string, status: CarStatus) => {
    setCars((prev) => {
      const next = prev.map((car) =>
        car.id === id
          ? {
              ...car,
              status,
              completedAt: status === 'done' ? new Date().toISOString().slice(0, 10) : undefined,
            }
          : car,
      )
      save('crm_cars', next)
      return next
    })
  }

  const addWorker = (worker: Omit<Worker, 'id'>) => {
    const newWorker: Worker = { ...worker, id: `w${Date.now()}` }
    setWorkers((prev) => {
      const next = [...prev, newWorker]
      save('crm_workers', next)
      return next
    })
    return newWorker
  }

  const addRequest = (request: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => {
    const newRequest: ServiceRequest = {
      ...request,
      id: `r${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setRequests((prev) => {
      const next = [newRequest, ...prev]
      save('crm_requests', next)
      return next
    })
    return newRequest
  }

  const updateRequestStatus = (id: string, status: ServiceRequest['status']) => {
    setRequests((prev) => {
      const next = prev.map((req) => (req.id === id ? { ...req, status } : req))
      save('crm_requests', next)
      return next
    })
  }

  const convertRequestToCar = (requestId: string) => {
    const request = requests.find((r) => r.id === requestId)
    if (!request) return null

    const parts = request.carDescription.split(' ')
    const yearMatch = request.carDescription.match(/\b(19|20)\d{2}\b/)
    const year = yearMatch ? parseInt(yearMatch[0], 10) : new Date().getFullYear()

    const newCar = addCar({
      make: parts[0] ?? 'Unknown',
      model: parts.slice(1).filter((p) => !/^\d{4}$/.test(p)).join(' ') || 'Unknown',
      year,
      plateNumber: 'TBD',
      customerName: request.customerName,
      customerPhone: request.phone,
      serviceType: request.serviceNeeded,
      assignedWorkerIds: [],
      status: 'in_progress',
      startedAt: new Date().toISOString().slice(0, 10),
      price: 0,
      notes: request.notes,
    })

    updateRequestStatus(requestId, 'converted')
    return newCar
  }

  const addPayout = (entry: Omit<PayoutEntry, 'id'>) => {
    setPayouts((prev) => {
      const next = [...prev, { ...entry, id: `p${Date.now()}` }]
      save('crm_payouts', next)
      return next
    })
  }

  const findCarsByPlate = (plate: string) => {
    const normalized = normalizePlate(plate)
    if (!normalized) return []
    return cars.filter((c) => normalizePlate(c.plateNumber) === normalized)
  }

  const searchCars = (query: string) => {
    if (!query.trim()) return cars
    return cars.filter((car) => carMatchesQuery(car, query))
  }

  const getWorkerPayoutSummary = (workerId: string) => summarizePayouts(payouts, workerId)

  const stats = useMemo(() => {
    const carsInProgress = cars.filter((c) => c.status === 'in_progress').length
    const carsDone = cars.filter((c) => c.status === 'done').length
    const activeWorkers = workers.filter((w) => w.active).length
    const pendingRequests = requests.filter((r) => r.status === 'pending').length
    const totalRevenue = cars.filter((c) => c.status === 'done').reduce((s, c) => s + c.price, 0)
    const totalRemainingPayouts = workers.reduce((s, w) => {
      const { remaining } = summarizePayouts(payouts, w.id)
      return s + Math.max(0, remaining)
    }, 0)

    return {
      carsInProgress,
      carsDone,
      activeWorkers,
      pendingRequests,
      totalRevenue,
      totalRemainingPayouts,
    }
  }, [cars, workers, requests, payouts])

  return (
    <CrmContext.Provider
      value={{
        cars,
        workers,
        requests,
        payouts,
        addCar,
        updateCarStatus,
        addWorker,
        addRequest,
        updateRequestStatus,
        convertRequestToCar,
        addPayout,
        findCarsByPlate,
        searchCars,
        getWorkerPayoutSummary,
        stats,
      }}
    >
      {children}
    </CrmContext.Provider>
  )
}

export function useCrm() {
  const ctx = useContext(CrmContext)
  if (!ctx) throw new Error('useCrm must be used within CrmProvider')
  return ctx
}

export type { PayoutType }
