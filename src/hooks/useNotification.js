import { useState, useEffect } from 'react'

export function useNotification(duracion = 3000) {
  const [notificacion, setNotificacion] = useState(null)

  const mostrar = (mensaje, tipo = 'info') => {
    setNotificacion({ id: Date.now(), mensaje, tipo })
  }

  const cerrar = () => setNotificacion(null)

  useEffect(() => {
    if (!notificacion) return
    const timeout = setTimeout(() => {
      setNotificacion(null)
    }, duracion)
    return () => clearTimeout(timeout)
  }, [notificacion, duracion])

  return { notificacion, mostrar, cerrar }
}