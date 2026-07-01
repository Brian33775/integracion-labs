import { useEffect, useState } from 'react'

const opcionesCategoria = [
  { value: 'personal', label: 'Personal' },
  { value: 'trabajo', label: 'Trabajo' },
  { value: 'estudio', label: 'Estudio' },
  { value: 'ideas', label: 'Ideas' }
]

export default function FormularioNota({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [titulo, setTitulo] = useState(initialValues?.titulo || '')
  const [contenido, setContenido] = useState(initialValues?.contenido || '')
  const [categoria, setCategoria] = useState(initialValues?.categoria || 'personal')
  const [fijada, setFijada] = useState(initialValues?.fijada || false)
  const [errores, setErrores] = useState({})

  useEffect(() => {
    setTitulo(initialValues?.titulo || '')
    setContenido(initialValues?.contenido || '')
    setCategoria(initialValues?.categoria || 'personal')
    setFijada(initialValues?.fijada || false)
  }, [initialValues])

  useEffect(() => {
    const siguienteErrores = {}

    if (!titulo.trim()) {
      siguienteErrores.titulo = 'El título es obligatorio.'
    } else if (titulo.trim().length < 3) {
      siguienteErrores.titulo = 'El título debe tener al menos 3 caracteres.'
    }

    if (!contenido.trim()) {
      siguienteErrores.contenido = 'El contenido es obligatorio.'
    } else if (contenido.trim().length < 10) {
      siguienteErrores.contenido = 'El contenido debe tener al menos 10 caracteres.'
    }

    setErrores(siguienteErrores)
  }, [titulo, contenido])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (Object.keys(errores).length) return

    onSubmit({ titulo: titulo.trim(), contenido: contenido.trim(), categoria, fijada })
  }

  return (
    <form className="nota-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
          placeholder="Escribe un título claro"
        />
        {errores.titulo && <p className="field-error">{errores.titulo}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="contenido">Contenido</label>
        <textarea
          id="contenido"
          rows="6"
          value={contenido}
          onChange={(event) => setContenido(event.target.value)}
          placeholder="Describe la nota con más detalles"
        />
        {errores.contenido && <p className="field-error">{errores.contenido}</p>}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            value={categoria}
            onChange={(event) => setCategoria(event.target.value)}
          >
            {opcionesCategoria.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group checkbox-group">
          <label htmlFor="fijada">Fijada</label>
          <input
            id="fijada"
            type="checkbox"
            checked={fijada}
            onChange={(event) => setFijada(event.target.checked)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary" disabled={Object.keys(errores).length > 0}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
