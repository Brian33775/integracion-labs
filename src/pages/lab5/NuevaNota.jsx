import { useNavigate } from 'react-router-dom'
import { useNotas } from '../../context/NotasContext'
import FormularioNota from '../../components/FormularioNota'

export default function NuevaNota() {
  const navigate = useNavigate()
  const { agregarNota } = useNotas()

  const handleGuardar = (datos) => {
    agregarNota({
      id: Date.now().toString(),
      fechaCreacion: new Date().toISOString(),
      ...datos
    })
    navigate('/notas')
  }

  return (
    <section className="form-card">
      <h2>Crear nueva nota</h2>
      <FormularioNota
        initialValues={{ titulo: '', contenido: '', categoria: 'personal', fijada: false }}
        submitLabel="Guardar nota"
        onSubmit={handleGuardar}
        onCancel={() => navigate('/notas')}
      />
    </section>
  )
}
