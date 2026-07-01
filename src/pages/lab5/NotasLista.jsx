import { Link } from 'react-router-dom'
import { useNotas } from '../../context/NotasContext'

const categorias = [
  { value: 'todas', label: 'Todas' },
  { value: 'personal', label: 'Personal' },
  { value: 'trabajo', label: 'Trabajo' },
  { value: 'estudio', label: 'Estudio' },
  { value: 'ideas', label: 'Ideas' }
]

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function obtenerExtracto(texto) {
  if (texto.length <= 100) return texto
  return `${texto.slice(0, 100).trim()}...`
}

export default function NotasLista() {
  const { state, cambiarBusqueda, cambiarFiltro, toggleFijada } = useNotas()
  const { notas, busqueda, filtroCategoria } = state
  const textoBusqueda = busqueda.trim().toLowerCase()

  const notasFiltradas = notas.filter((nota) => {
    const texto = `${nota.titulo} ${nota.contenido}`.toLowerCase()
    const coincideBusqueda = texto.includes(textoBusqueda)
    const coincideCategoria = filtroCategoria === 'todas' || nota.categoria === filtroCategoria
    return coincideBusqueda && coincideCategoria
  })

  const notasFijadas = notasFiltradas.filter((nota) => nota.fijada)
  const notasNormales = notasFiltradas.filter((nota) => !nota.fijada)

  return (
    <article>
      <div className="section-title-row">
        <div>
          <h2>Mis notas</h2>
          <p>Filtra por categoría o busca títulos y contenido para encontrar tu nota.</p>
        </div>
        <div className="summary-card">
          <span className="summary-label">Visibles</span>
          <strong>{notasFiltradas.length} de {notas.length}</strong>
        </div>
      </div>

      <div className="filter-form">
        <div className="form-group">
          <label htmlFor="busqueda">Buscar</label>
          <input
            id="busqueda"
            type="search"
            value={busqueda}
            onChange={(event) => cambiarBusqueda(event.target.value)}
            placeholder="Buscar por título o contenido"
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" value={filtroCategoria} onChange={(event) => cambiarFiltro(event.target.value)}>
            {categorias.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {notasFiltradas.length === 0 ? (
        <div className="empty-state">
          <h3>No hay notas que coincidan con ese filtro.</h3>
          <p>Cambia la categoría o intenta con otra palabra clave.</p>
        </div>
      ) : (
        <div className="note-grid">
          {notasFijadas.length > 0 && (
            <div className="note-row">
              <div className="note-row-header">
                <strong>Notas fijadas</strong>
              </div>
              {notasFijadas.map((nota) => (
                <Link key={nota.id} to={`/notas/${nota.id}`} className="note-card pinned">
                  <div className="note-card-header">
                    <div>
                      <span className={`badge-category badge-category-${nota.categoria}`}>{nota.categoria}</span>
                      <h3>{nota.titulo}</h3>
                    </div>
                    <span aria-label="Fijada">📌</span>
                  </div>
                  <p>{obtenerExtracto(nota.contenido)}</p>
                  <div className="note-card-footer">
                    <span className="note-row-meta">{formatearFecha(nota.fechaCreacion)}</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        toggleFijada(nota.id)
                      }}
                    >
                      Desfijar
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {notasNormales.map((nota) => (
            <Link key={nota.id} to={`/notas/${nota.id}`} className="note-card">
              <div className="note-card-header">
                <div>
                  <span className={`badge-category badge-category-${nota.categoria}`}>{nota.categoria}</span>
                  <h3>{nota.titulo}</h3>
                </div>
              </div>
              <p>{obtenerExtracto(nota.contenido)}</p>
              <div className="note-card-footer">
                <span className="note-row-meta">{formatearFecha(nota.fechaCreacion)}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        toggleFijada(nota.id)
                      }}
                >
                  Fijar
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </article>
  )
}
