import { Link, useNavigate, useParams } from 'react-router-dom'
import { useNotas } from '../../context/NotasContext'

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export default function DetalleNota() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, eliminarNota } = useNotas()
  const nota = state.notas.find((nota) => nota.id === id)

  if (!nota) {
    return (
      <section className="empty-state">
        <h2>Nota no encontrada</h2>
        <p>La nota solicitada no existe o fue eliminada.</p>
        <Link to="/notas" className="btn btn-primary">Volver a notas</Link>
      </section>
    )
  }

  const handleEliminar = () => {
    if (window.confirm('¿Estás seguro de eliminar esta nota?')) {
      eliminarNota(nota.id)
      navigate('/notas')
    }
  }

  return (
    <section className="note-detail-card">
      <div className="note-detail-header">
        <div>
          <span className={`badge-category badge-category-${nota.categoria}`}>{nota.categoria}</span>
          <h2>{nota.titulo}</h2>
          <p className="note-row-meta">Creada el {formatearFecha(nota.fechaCreacion)}</p>
        </div>
        <div className="note-actions">
          <Link to="/notas" className="btn btn-secondary">Volver a notas</Link>
          <Link to={`/notas/${nota.id}/editar`} className="btn btn-primary">Editar</Link>
          <button type="button" className="btn btn-danger" onClick={handleEliminar}>Eliminar</button>
        </div>
      </div>
      <div className="note-detail-content">
        <p>{nota.contenido}</p>
      </div>
      <div className="note-row-meta">Estado: {nota.fijada ? 'Fijada' : 'Sin fijar'}</div>
    </section>
  )
}
