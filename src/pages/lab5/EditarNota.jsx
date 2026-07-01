import { useNavigate, useParams, Link } from 'react-router-dom'
import { useNotas } from '../../context/NotasContext'
import FormularioNota from '../../components/FormularioNota'

export default function EditarNota() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, editarNota } = useNotas()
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

  const handleGuardar = (datos) => {
    editarNota(nota.id, datos)
    navigate(`/notas/${nota.id}`)
  }

  return (
    <section className="form-card">
      <h2>Editar nota</h2>
      <FormularioNota
        initialValues={{
          titulo: nota.titulo,
          contenido: nota.contenido,
          categoria: nota.categoria,
          fijada: nota.fijada
        }}
        submitLabel="Actualizar nota"
        onSubmit={handleGuardar}
        onCancel={() => navigate(`/notas/${nota.id}`)}
      />
    </section>
  )
}
