import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CrmProvider } from './context/CrmContext'
import { SearchProvider } from './context/SearchContext'
import { AppLayout } from './components/layout/AppLayout'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { LoginPage } from './pages/LoginPage'
import { CarsPage } from './pages/CarsPage'
import { WorkersPage } from './pages/WorkersPage'
import { StatisticsPage } from './pages/StatisticsPage'
import { RequestsPage } from './pages/RequestsPage'
import { PayoutsPage } from './pages/PayoutsPage'
import { SettingsPage } from './pages/SettingsPage'

function AppRoutes() {
  return (
    <SearchProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/cars" replace />} />
            <Route path="cars" element={<CarsPage />} />
            <Route path="workers" element={<WorkersPage />} />
            <Route path="statistics" element={<StatisticsPage />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route path="payouts" element={<PayoutsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/cars" replace />} />
      </Routes>
    </SearchProvider>
  )
}

function App() {
  return (
    <AuthProvider>
      <CrmProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CrmProvider>
    </AuthProvider>
  )
}

export default App
