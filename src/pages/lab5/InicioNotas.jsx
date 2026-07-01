import { useNotas } from '../../context/NotasContext'

export default function InicioNotas() {
  const { state } = useNotas()
  const totalNotas = state.notas.length
  const fijadas = state.notas.filter((nota) => nota.fijada).length
  const resumenCategorias = state.notas.reduce((acc, nota) => {
    acc[nota.categoria] = (acc[nota.categoria] || 0) + 1
    return acc
  }, {})

  return (
    <section className="section-title-row">
      <div>
        <h2>Bienvenido a MisNotas</h2>
        <p>Gestiona tus notas fácilmente con filtros, detalle y navegación completa.</p>
      </div>
      <div className="summary-grid">
        <div className="summary-card">
          <span className="summary-label">Total de notas</span>
          <strong>{totalNotas}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Notas fijadas</span>
          <strong>{fijadas}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Personal</span>
          <strong>{resumenCategorias.personal || 0}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Trabajo</span>
          <strong>{resumenCategorias.trabajo || 0}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Estudio</span>
          <strong>{resumenCategorias.estudio || 0}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Ideas</span>
          <strong>{resumenCategorias.ideas || 0}</strong>
        </div>
      </div>
    </section>
  )
}
