import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui/Button'
import { BackgroundMock } from '../components/auth/BackgroundMock'
import { WORKSPACE } from '../data/initialData'
import './LoginPage.css'

export function LoginPage() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('admin@autozmeu.ro')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/cars" replace />

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(email, password)) {
      setError('')
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="login-page">
      <BackgroundMock />

      <div className="login-page__overlay">
        <div className="login-page__modal">
          <img src={WORKSPACE.logo} alt="" className="login-page__logo" />

          <h1 className="login-page__title">Auto Zmeu</h1>
          <p className="login-page__subtitle">Sign in to your service CRM</p>

          <form className="login-page__form" onSubmit={handleSubmit}>
            <div className="login-page__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@autozmeu.ro"
                autoComplete="email"
              />
            </div>
            <div className="login-page__field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {error && <p className="login-page__error">{error}</p>}

            <Button variant="primary" className="login-page__submit" type="submit">
              Continue
            </Button>
          </form>

          <p className="login-page__hint">
            Demo: <code>admin@autozmeu.ro</code> / <code>admin123</code>
          </p>
        </div>
      </div>
    </div>
  )
}
