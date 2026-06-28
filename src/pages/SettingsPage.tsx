import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconArrowLeft,
  IconBell,
  IconMoon,
  IconSun,
  IconUser,
  IconUsers,
} from '@tabler/icons-react'
import { useAuth } from '../context/AuthContext'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import './SettingsPage.css'

export function SettingsPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [theme, setTheme] = useState(() => localStorage.getItem('crm_theme') ?? 'light')
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [membersOpen, setMembersOpen] = useState(false)
  const [profileName, setProfileName] = useState(user?.name ?? '')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('crm_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="settings-page">
      <div className="settings-page__header">
        <Button
          variant="ghost"
          size="sm"
          icon={<IconArrowLeft size={16} stroke={1.5} />}
          onClick={() => navigate('/cars')}
        >
          Back
        </Button>
        <h1>Settings</h1>
      </div>

      <div className="settings-page__profile">
        <Avatar name={user?.name ?? 'User'} size="lg" />
        <div>
          <div className="settings-page__name">{user?.name}</div>
          <div className="settings-page__email">{user?.email}</div>
        </div>
        <Button variant="secondary" size="sm" onClick={logout}>
          Sign out
        </Button>
      </div>

      <div className="settings-page__section">
        <h2>User</h2>
        <div className="settings-page__items">
          <button type="button" className="settings-page__item" onClick={() => setProfileOpen(true)}>
            <IconUser size={18} stroke={1.5} />
            <div>
              <div className="settings-page__item-label">Profile</div>
              <div className="settings-page__item-desc">Manage your personal information</div>
            </div>
          </button>
          <button type="button" className="settings-page__item" onClick={() => setNotificationsOpen(true)}>
            <IconBell size={18} stroke={1.5} />
            <div>
              <div className="settings-page__item-label">Notifications</div>
              <div className="settings-page__item-desc">Configure alerts for new requests</div>
            </div>
          </button>
        </div>
      </div>

      <div className="settings-page__section">
        <h2>Workspace</h2>
        <div className="settings-page__items">
          <button type="button" className="settings-page__item" onClick={() => setMembersOpen(true)}>
            <IconUsers size={18} stroke={1.5} />
            <div>
              <div className="settings-page__item-label">Members</div>
              <div className="settings-page__item-desc">Manage team access</div>
            </div>
          </button>
          <button type="button" className="settings-page__item" onClick={toggleTheme}>
            {theme === 'light' ? <IconMoon size={18} stroke={1.5} /> : <IconSun size={18} stroke={1.5} />}
            <div>
              <div className="settings-page__item-label">Appearance</div>
              <div className="settings-page__item-desc">
                {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              </div>
            </div>
          </button>
        </div>
      </div>

      {profileOpen && (
        <Modal title="Profile" onClose={() => setProfileOpen(false)}>
          <div className="form-field">
            <label htmlFor="profile-name">Display name</label>
            <input id="profile-name" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input value={user?.email ?? ''} disabled />
          </div>
          <div className="form-actions">
            <Button variant="secondary" onClick={() => setProfileOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setProfileOpen(false)}>Save</Button>
          </div>
        </Modal>
      )}

      {notificationsOpen && (
        <Modal title="Notifications" onClose={() => setNotificationsOpen(false)}>
          <label className="settings-toggle">
            <input type="checkbox" defaultChecked />
            <span>New customer requests</span>
          </label>
          <label className="settings-toggle">
            <input type="checkbox" defaultChecked />
            <span>Car marked as done</span>
          </label>
          <label className="settings-toggle">
            <input type="checkbox" />
            <span>Payout reminders</span>
          </label>
          <div className="form-actions">
            <Button variant="primary" onClick={() => setNotificationsOpen(false)}>Done</Button>
          </div>
        </Modal>
      )}

      {membersOpen && (
        <Modal title="Members" onClose={() => setMembersOpen(false)}>
          <p className="settings-page__modal-text">
            Team member management will be available when backend is connected.
            Currently only admin access is supported.
          </p>
          <div className="form-actions">
            <Button variant="primary" onClick={() => setMembersOpen(false)}>OK</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
