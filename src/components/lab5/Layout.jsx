import { Outlet, NavLink } from 'react-router-dom'
import { useNotas } from '../../context/NotasContext'

export default function LayoutNotas() {
  const { state, notificacion } = useNotas()
  const total = state.notas.length
  const fijadas = state.notas.filter((nota) => nota.fijada).length

  return (
    <div className="layout-notas">
      {notificacion && (
        <div className={`notificacion notificacion-${notificacion.tipo}`}>
          {notificacion.mensaje}
        </div>
      )}
      <header className="layout-header">
        <div>
          <h1>MisNotas</h1>
          <p className="layout-summary">Total de notas: {total} · Notas fijadas: {fijadas}</p>
        </div>
        <nav className="layout-notas-nav">
          <NavLink to="/notas" end className={({ isActive }) => (isActive ? 'tab-link active' : 'tab-link')}>
            Inicio
          </NavLink>
          <NavLink to="/notas/nueva" className={({ isActive }) => (isActive ? 'tab-link active' : 'tab-link')}>
            Nueva nota
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="app-footer">© 2026 MisNotas</footer>
    </div>
  )
}
