import type { ReactNode } from 'react'

export type CarStatus = 'in_progress' | 'done'

export type Car = {
  id: string
  make: string
  model: string
  year: number
  plateNumber: string
  customerName: string
  customerPhone: string
  serviceType: string
  assignedWorkerIds: string[]
  status: CarStatus
  startedAt: string
  completedAt?: string
  price: number
  notes?: string
}

export type Worker = {
  id: string
  name: string
  role: string
  phone: string
  payPeriod: 'daily' | 'weekly' | 'monthly'
  rate: number
  active: boolean
}

export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'converted'

export type ServiceRequest = {
  id: string
  customerName: string
  phone: string
  carDescription: string
  serviceNeeded: string
  status: RequestStatus
  createdAt: string
  notes?: string
}

export type PayoutType = 'earning' | 'advance' | 'payment'

export type PayoutEntry = {
  id: string
  workerId: string
  type: PayoutType
  amount: number
  date: string
  note?: string
}

export type TableColumn<T> = {
  key: keyof T | string
  label: string
  width: number
  render?: (record: T) => ReactNode
}
