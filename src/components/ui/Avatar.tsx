import { getAvatarColor, getInitials } from '../../data/initialData'
import './Avatar.css'

type AvatarProps = {
  name: string
  size?: 'sm' | 'md' | 'lg'
  src?: string
}

export function Avatar({ name, size = 'md', src }: AvatarProps) {
  const initials = getInitials(name)
  const color = getAvatarColor(name)

  return (
    <div
      className={`avatar avatar--${size}`}
      style={{ backgroundColor: src ? undefined : color }}
      title={name}
    >
      {src ? (
        <img src={src} alt={name} className="avatar__img" />
      ) : (
        <span className="avatar__initials">{initials}</span>
      )}
    </div>
  )
}
