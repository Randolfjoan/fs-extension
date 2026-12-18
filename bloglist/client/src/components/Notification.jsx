import { useStore } from '../store'

const Notification = () => {
  const notification = useStore((s) => s.notification)
  if (!notification) return null
  return <div className={`notification ${notification.type || 'info'}`}>{notification.message}</div>
}

export default Notification
