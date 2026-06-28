import { useEffect, useState } from 'react'
import { IconX } from '@tabler/icons-react'
import { useAnimatedClose, useBodyScrollLock, useEscapeClose } from '../../hooks/useAnimatedClose'
import { Avatar } from '../ui/Avatar'
import './RecordDetail.css'

type Field = {
  label: string
  value: React.ReactNode
}

type Tab = {
  id: string
  label: string
  fields?: Field[]
  content?: React.ReactNode
}

type RecordDetailProps = {
  title: string
  subtitle?: string
  avatarName?: string
  fields?: Field[]
  tabs?: Tab[]
  activeTab?: string
  onTabChange?: (tabId: string) => void
  onClose: () => void
  mobileOverlay?: boolean
}

export function RecordDetail({
  title,
  subtitle,
  avatarName,
  fields,
  tabs,
  activeTab: controlledTab,
  onTabChange,
  onClose,
  mobileOverlay = false,
}: RecordDetailProps) {
  const tabList: Tab[] = tabs ?? [{ id: 'home', label: 'Home', fields: fields ?? [] }]
  const [internalTab, setInternalTab] = useState(tabList[0].id)
  const [contentKey, setContentKey] = useState(0)
  const activeTab = controlledTab ?? internalTab
  const { visible, closing, close } = useAnimatedClose(onClose)

  useBodyScrollLock(mobileOverlay)
  useEscapeClose(close, mobileOverlay)

  const setActiveTab = (tabId: string) => {
    if (tabId !== activeTab) setContentKey((k) => k + 1)
    if (onTabChange) onTabChange(tabId)
    else setInternalTab(tabId)
  }

  useEffect(() => {
    if (!controlledTab) setInternalTab(tabList[0].id)
  }, [title, controlledTab])

  useEffect(() => {
    setContentKey((k) => k + 1)
  }, [title])

  const current = tabList.find((t) => t.id === activeTab) ?? tabList[0]

  const panel = (
    <aside
      className={`record-detail ${mobileOverlay ? 'record-detail--overlay' : ''} ${visible ? 'record-detail--visible' : ''} ${closing ? 'record-detail--closing' : ''}`}
    >
      {mobileOverlay && <div className="record-detail__handle" aria-hidden="true" />}

      <div className="record-detail__header">
        <div className="record-detail__header-info">
          {avatarName && <Avatar name={avatarName} size="lg" />}
          <div>
            <h2 className="record-detail__title">{title}</h2>
            {subtitle && <p className="record-detail__subtitle">{subtitle}</p>}
          </div>
        </div>
        <button type="button" className="record-detail__close" onClick={close} aria-label="Close panel">
          <IconX size={16} stroke={1.5} />
        </button>
      </div>

      {tabList.length > 1 && (
        <div className="record-detail__tabs">
          {tabList.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`record-detail__tab ${activeTab === tab.id ? 'record-detail__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div key={contentKey} className="record-detail__content record-detail__content--animated">
        {current.content ?? current.fields?.map((field) => (
          <div key={field.label} className="record-detail__field">
            <span className="record-detail__field-label">{field.label}</span>
            <div className="record-detail__field-value">{field.value}</div>
          </div>
        ))}
      </div>
    </aside>
  )

  if (mobileOverlay) {
    return (
      <>
        <div
          className={`record-detail-backdrop ${visible ? 'record-detail-backdrop--visible' : ''} ${closing ? 'record-detail-backdrop--closing' : ''}`}
          onClick={close}
          role="presentation"
        />
        {panel}
      </>
    )
  }

  return panel
}
