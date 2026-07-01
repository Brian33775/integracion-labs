import { useState, useEffect } from 'react'
import BotonAccion from './BotonAccion'
import Alerta from './Alerta'

export default function FormularioEvento() {
  const [form, setForm] = useState({
    titulo: '',
    fecha: '',
    categoria: '',
    descripcion: '',
    esPublico: false,
  })
  const [errores, setErrores] = useState({})
  const [confirmado, setConfirmado] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const validar = () => {
    const err = {}
    if (form.titulo.length < 5) err.titulo = 'Mínimo 5 caracteres'
    if (!form.fecha || new Date(form.fecha) < new Date()) err.fecha = 'Fecha inválida o pasada'
    if (!form.categoria) err.categoria = 'Selecciona una categoría'
    if (form.descripcion.length < 20) err.descripcion = 'Mínimo 20 caracteres'
    setErrores(err)
    return Object.keys(err).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validar()) {
      setConfirmado(true)
      setForm({ titulo: '', fecha: '', categoria: '', descripcion: '', esPublico: false })
      setErrores({})
      setTimeout(() => setConfirmado(false), 4000)
    }
  }

  const camposVacios = !form.titulo || !form.fecha || !form.categoria || !form.descripcion

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título</label>
          <input name="titulo" value={form.titulo} onChange={handleChange} />
          {errores.titulo && <Alerta tipo="error" titulo="Error">{errores.titulo}</Alerta>}
        </div>
        <div className="form-group">
          <label>Fecha</label>
          <input type="date" name="fecha" value={form.fecha} onChange={handleChange} />
          {errores.fecha && <Alerta tipo="error" titulo="Error">{errores.fecha}</Alerta>}
        </div>
        <div className="form-group">
          <label>Categoría</label>
          <select name="categoria" value={form.categoria} onChange={handleChange}>
            <option value="">Selecciona...</option>
            <option value="conferencia">Conferencia</option>
            <option value="taller">Taller</option>
            <option value="seminario">Seminario</option>
            <option value="otro">Otro</option>
          </select>
          {errores.categoria && <Alerta tipo="error" titulo="Error">{errores.categoria}</Alerta>}
        </div>
        <div className="form-group">
          <label>Descripción</label>
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows="3" />
          {errores.descripcion && <Alerta tipo="error" titulo="Error">{errores.descripcion}</Alerta>}
        </div>
        <div className="form-group">
          <label>
            <input type="checkbox" name="esPublico" checked={form.esPublico} onChange={handleChange} />
            Evento público
          </label>
        </div>
        <BotonAccion texto="Registrar evento" variante="primario" disabled={camposVacios} />
      </form>
      {confirmado && (
        <Alerta tipo="exito" titulo="¡Registrado!">
          Resumen: {form.titulo} - {form.fecha} - {form.categoria} - {form.esPublico ? 'Público' : 'Privado'}
        </Alerta>
      )}
    </div>
  )
}