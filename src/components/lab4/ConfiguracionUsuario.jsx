import { useState, useEffect } from 'react'
import BotonAccion from '../lab3/BotonAccion'

export default function ConfiguracionUsuario() {
  const [config, setConfig] = useState(() => {
    try {
      const guardado = localStorage.getItem('config-usuario')
      if (guardado) return JSON.parse(guardado)
    } catch {}
    return { nombre: '', tema: 'claro', notificaciones: true }
  })

  useEffect(() => {
    localStorage.setItem('config-usuario', JSON.stringify(config))
  }, [config])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const resetear = () => {
    localStorage.removeItem('config-usuario')
    setConfig({ nombre: '', tema: 'claro', notificaciones: true })
  }

  return (
    <div className="card">
      <h3>Configuración de Usuario</h3>
      <div className="form-group">
        <label>Nombre</label>
        <input name="nombre" value={config.nombre} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Tema</label>
        <select name="tema" value={config.tema} onChange={handleChange}>
          <option value="claro">Claro</option>
          <option value="oscuro">Oscuro</option>
        </select>
      </div>
      <div className="form-group">
        <label>
          <input type="checkbox" name="notificaciones" checked={config.notificaciones} onChange={handleChange} />
          Recibir notificaciones
        </label>
      </div>
      <div className="flex">
        <BotonAccion texto="Restablecer valores" variante="peligro" onClick={resetear} />
      </div>
      <div className="mt-2">
        <strong>Vista previa:</strong>
        <pre>{JSON.stringify(config, null, 2)}</pre>
      </div>
    </div>
  )
}