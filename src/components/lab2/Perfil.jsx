export default function Perfil() {
  const nombre = 'Brian Alex'
  const profesion = 'Desarrolladora Frontend'
  const experiencia = 5
  const disponible = true

  return (
    <div className="card">
      <h2>{nombre}</h2>
      <p>{profesion}</p>
      <p>{experiencia} años de experiencia</p>
      <p>{disponible ? 'Disponible para contratar' : 'No disponible'}</p>
    </div>
  )
}