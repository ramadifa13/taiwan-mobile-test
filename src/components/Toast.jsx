import { useEffect } from 'react'

export default function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined
    const timer = window.setTimeout(onDismiss, 2800)
    return () => window.clearTimeout(timer)
  }, [message, onDismiss])

  return message ? <div className="toast" role="status"><span>✓</span>{message}<button onClick={onDismiss} aria-label="Tutup notifikasi">×</button></div> : null
}
