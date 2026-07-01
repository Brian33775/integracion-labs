export default function Tarjeta() {
  const datos = {
    titulo: 'React Avanzado',
    descripcion: 'Curso sobre hooks, contexto y optimización.',
    etiquetas: ['React', 'Hooks', 'Context'],
    destacado: true,
  }

  return (
    <div className="card" style={{
      border: datos.destacado ? '2px solid #3b82f6' : '1px solid #e2e8f0',
      background: datos.destacado ? '#f0f7ff' : '#fff'
    }}>
      <h3>{datos.titulo}</h3>
      <p>{datos.descripcion}</p>
      <div className="flex">
        {datos.etiquetas.map((et, i) => (
          <span key={i} className="badge" style={{ background: '#3b82f6', color: '#fff' }}>{et}</span>
        ))}
      </div>
    </div>
  )
}