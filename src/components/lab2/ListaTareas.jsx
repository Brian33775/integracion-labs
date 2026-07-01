export default function ListaTareas() {
  const tareas = [
    { id: 1, titulo: 'Estudiar React', completada: false, prioridad: 'alta' },
    { id: 2, titulo: 'Hacer ejercicio', completada: true, prioridad: 'media' },
    { id: 3, titulo: 'Leer un libro', completada: false, prioridad: 'baja' },
    { id: 4, titulo: 'Preparar presentación', completada: false, prioridad: 'alta' },
    { id: 5, titulo: 'Comprar víveres', completada: true, prioridad: 'media' },
    { id: 6, titulo: 'Llamar al cliente', completada: false, prioridad: 'alta' },
    { id: 7, titulo: 'Limpiar escritorio', completada: true, prioridad: 'baja' },
  ]

  const pendientes = tareas.filter(t => !t.completada)
  const completadas = tareas.filter(t => t.completada)

  return (
    <div className="card">
      <h3>Tareas Pendientes ({pendientes.length})</h3>
      {pendientes.length === 0 ? <p>No hay tareas pendientes</p> : (
        <ul>
          {pendientes.map(t => (
            <li key={t.id} style={{ fontWeight: t.prioridad === 'alta' ? 'bold' : 'normal', color: t.prioridad === 'alta' ? 'red' : 'inherit' }}>
              {t.titulo} <span className="badge">{t.prioridad}</span>
            </li>
          ))}
        </ul>
      )}

      <h3>Tareas Completadas ({completadas.length})</h3>
      {completadas.length === 0 ? <p>No hay tareas completadas</p> : (
        <ul>
          {completadas.map(t => (
            <li key={t.id} style={{ textDecoration: 'line-through' }}>
              {t.titulo}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}