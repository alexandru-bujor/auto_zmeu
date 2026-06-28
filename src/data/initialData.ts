import type { Car, PayoutEntry, ServiceRequest, Worker } from '../types'
import logoImage from '../assets/zmeu.jpg'

export const DEMO_USER = {
  email: 'admin@autozmeu.ro',
  password: 'admin123',
  name: 'Admin',
  avatar: 'AD',
}

export const WORKSPACE = {
  name: 'Auto Zmeu',
  logo: logoImage,
}

export const INITIAL_WORKERS: Worker[] = [
  { id: 'w1', name: 'Ion Popescu', role: 'Mechanic', phone: '0721 111 111', payPeriod: 'weekly', rate: 2500, active: true },
  { id: 'w2', name: 'Vasile Munteanu', role: 'Painter', phone: '0722 222 222', payPeriod: 'weekly', rate: 2200, active: true },
  { id: 'w3', name: 'Andrei Rusu', role: 'Electrician', phone: '0723 333 333', payPeriod: 'daily', rate: 350, active: true },
  { id: 'w4', name: 'Mihai Ciobanu', role: 'Bodywork', phone: '0724 444 444', payPeriod: 'monthly', rate: 8500, active: true },
  { id: 'w5', name: 'Doru Stan', role: 'Detailing', phone: '0725 555 555', payPeriod: 'daily', rate: 280, active: true },
]

export const INITIAL_CARS: Car[] = [
  {
    id: 'c1',
    make: 'BMW',
    model: '320d',
    year: 2018,
    plateNumber: 'B 123 ABC',
    customerName: 'Alexandru Marin',
    customerPhone: '0730 100 200',
    serviceType: 'Engine repair',
    assignedWorkerIds: ['w1', 'w3'],
    status: 'in_progress',
    startedAt: '2026-06-25',
    price: 4200,
    notes: 'Turbo replacement + oil leak fix',
  },
  {
    id: 'c2',
    make: 'Audi',
    model: 'A4',
    year: 2019,
    plateNumber: 'B 456 DEF',
    customerName: 'Elena Dumitrescu',
    customerPhone: '0731 200 300',
    serviceType: 'Full repaint',
    assignedWorkerIds: ['w2', 'w4'],
    status: 'in_progress',
    startedAt: '2026-06-26',
    price: 6800,
    notes: 'Front bumper + hood',
  },
  {
    id: 'c3',
    make: 'VW',
    model: 'Golf 7',
    year: 2017,
    plateNumber: 'B 789 GHI',
    customerName: 'Cristian Ionescu',
    customerPhone: '0732 300 400',
    serviceType: 'Brake service',
    assignedWorkerIds: ['w1'],
    status: 'in_progress',
    startedAt: '2026-06-27',
    price: 950,
  },
  {
    id: 'c4',
    make: 'Mercedes',
    model: 'C220',
    year: 2020,
    plateNumber: 'B 321 JKL',
    customerName: 'Maria Stoica',
    customerPhone: '0733 400 500',
    serviceType: 'Detailing + polish',
    assignedWorkerIds: ['w5'],
    status: 'in_progress',
    startedAt: '2026-06-28',
    price: 1200,
  },
  {
    id: 'c5',
    make: 'Dacia',
    model: 'Logan',
    year: 2016,
    plateNumber: 'B 654 MNO',
    customerName: 'George Toma',
    customerPhone: '0734 500 600',
    serviceType: 'Clutch replacement',
    assignedWorkerIds: ['w1'],
    status: 'done',
    startedAt: '2026-06-10',
    completedAt: '2026-06-18',
    price: 2100,
  },
  {
    id: 'c6',
    make: 'Opel',
    model: 'Astra',
    year: 2015,
    plateNumber: 'B 987 PQR',
    customerName: 'Ana Popa',
    customerPhone: '0735 600 700',
    serviceType: 'AC repair',
    assignedWorkerIds: ['w3'],
    status: 'done',
    startedAt: '2026-06-12',
    completedAt: '2026-06-20',
    price: 780,
  },
  {
    id: 'c7',
    make: 'Ford',
    model: 'Focus',
    year: 2018,
    plateNumber: 'B 147 STU',
    customerName: 'Radu Enache',
    customerPhone: '0736 700 800',
    serviceType: 'Suspension',
    assignedWorkerIds: ['w1', 'w4'],
    status: 'done',
    startedAt: '2026-06-05',
    completedAt: '2026-06-15',
    price: 1650,
  },
]

export const INITIAL_REQUESTS: ServiceRequest[] = [
  {
    id: 'r1',
    customerName: 'Petru Vasilescu',
    phone: '0740 111 222',
    carDescription: 'Skoda Octavia 2019, diesel',
    serviceNeeded: 'Timing belt + water pump',
    status: 'pending',
    createdAt: '2026-06-28',
    notes: 'Customer wants estimate first',
  },
  {
    id: 'r2',
    customerName: 'Ioana Radu',
    phone: '0741 222 333',
    carDescription: 'Toyota Corolla 2021',
    serviceNeeded: 'Scratch repair on rear door',
    status: 'pending',
    createdAt: '2026-06-27',
  },
  {
    id: 'r3',
    customerName: 'Nicolae Gheorghe',
    phone: '0742 333 444',
    carDescription: 'Renault Megane 2017',
    serviceNeeded: 'Full service + diagnostics',
    status: 'accepted',
    createdAt: '2026-06-26',
  },
  {
    id: 'r4',
    customerName: 'Simona Luca',
    phone: '0743 444 555',
    carDescription: 'Hyundai Tucson 2020',
    serviceNeeded: 'Windshield replacement',
    status: 'converted',
    createdAt: '2026-06-20',
    notes: 'Converted to active job',
  },
]

export const INITIAL_PAYOUTS: PayoutEntry[] = [
  { id: 'p1', workerId: 'w1', type: 'earning', amount: 2500, date: '2026-06-23', note: 'Week 25 earnings' },
  { id: 'p2', workerId: 'w1', type: 'advance', amount: 500, date: '2026-06-24', note: 'Advance payment' },
  { id: 'p3', workerId: 'w2', type: 'earning', amount: 2200, date: '2026-06-23', note: 'Week 25 earnings' },
  { id: 'p4', workerId: 'w2', type: 'advance', amount: 300, date: '2026-06-25', note: 'Advance payment' },
  { id: 'p5', workerId: 'w3', type: 'earning', amount: 350, date: '2026-06-28', note: 'Daily - Jun 28' },
  { id: 'p6', workerId: 'w3', type: 'earning', amount: 350, date: '2026-06-27', note: 'Daily - Jun 27' },
  { id: 'p7', workerId: 'w3', type: 'advance', amount: 200, date: '2026-06-26', note: 'Advance payment' },
  { id: 'p8', workerId: 'w4', type: 'earning', amount: 8500, date: '2026-06-01', note: 'June salary' },
  { id: 'p9', workerId: 'w4', type: 'advance', amount: 1000, date: '2026-06-15', note: 'Advance payment' },
  { id: 'p10', workerId: 'w5', type: 'earning', amount: 280, date: '2026-06-28', note: 'Daily - Jun 28' },
  { id: 'p11', workerId: 'w1', type: 'payment', amount: 1500, date: '2026-06-20', note: 'Partial payment' },
]

export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('ro-MD')} MDL`
}

export const PAYOUT_TYPE_LABELS = {
  earning: 'Earnings',
  advance: 'Advance payment',
  payment: 'Payment',
} as const

export function getPayoutTypeLabel(type: keyof typeof PAYOUT_TYPE_LABELS): string {
  return PAYOUT_TYPE_LABELS[type]
}

export function formatNumber(n: number): string {
  return n.toLocaleString('ro-MD')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function getAvatarColor(name: string): string {
  const colors = [
    '#1961ed', '#7c3aed', '#db2777', '#d97706', '#3e8f68',
    '#0891b2', '#dc2626', '#4f46e5', '#059669', '#9333ea',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

export const REQUEST_STATUS_LABELS: Record<ServiceRequest['status'], string> = {
  pending: 'Pending',
  accepted: 'Accepted',
  rejected: 'Rejected',
  converted: 'Converted',
}

export const REQUEST_STATUS_COLORS: Record<ServiceRequest['status'], { bg: string; text: string }> = {
  pending: { bg: 'var(--color-accent-orange-light)', text: 'var(--color-accent-orange)' },
  accepted: { bg: 'var(--color-accent-blue-light)', text: 'var(--color-accent-blue)' },
  rejected: { bg: 'var(--color-accent-pink-light)', text: 'var(--color-accent-pink)' },
  converted: { bg: 'var(--color-accent-green-light)', text: 'var(--color-accent-green)' },
}
