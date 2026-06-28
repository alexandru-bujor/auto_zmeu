import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { CommandMenu } from './CommandMenu'
import { MobileBottomNav } from './MobileBottomNav'
import { MobileTopBar } from './MobileTopBar'
import './AppLayout.css'

export function AppLayout() {
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen((open) => !open)
      }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="app-layout">
      <MobileTopBar onSearchFocus={() => setCommandOpen(true)} />
      <div className="app-layout__body">
        <Sidebar onSearchFocus={() => setCommandOpen(true)} />
        <main className="app-layout__main">
          <Outlet context={{ openCommand: () => setCommandOpen(true) }} />
        </main>
      </div>
      <MobileBottomNav />
      {commandOpen && (
        <CommandMenu onClose={() => setCommandOpen(false)} />
      )}
    </div>
  )
}
