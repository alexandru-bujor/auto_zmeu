import type { ReactNode } from 'react'
import { useAnimatedClose, useBodyScrollLock, useEscapeClose } from '../../hooks/useAnimatedClose'
import './Modal.css'

type ModalProps = {
  title: string
  onClose: () => void
  children: ReactNode
  size?: 'md' | 'lg'
}

export function Modal({ title, onClose, children, size = 'md' }: ModalProps) {
  const { visible, closing, close } = useAnimatedClose(onClose)
  useBodyScrollLock(true)
  useEscapeClose(close)

  return (
    <div
      className={`modal-overlay ${visible ? 'modal-overlay--visible' : ''} ${closing ? 'modal-overlay--closing' : ''}`}
      onClick={close}
      role="presentation"
    >
      <div
        className={`modal modal--${size} ${visible ? 'modal--visible' : ''} ${closing ? 'modal--closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="modal-title"
        aria-modal="true"
      >
        <div className="modal__handle" aria-hidden="true" />
        <div className="modal__header">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="modal__close" onClick={close} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  )
}
