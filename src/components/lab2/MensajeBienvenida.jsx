export default function MensajeBienvenida() {
  const usuario = { nombre: 'Brian Alex', rol: 'admin' }

  if (usuario === null) {
    return <div className="card">Por favor, inicia sesión para continuar</div>
  }

  return (
    <div className="card">
      <h2>Bienvenido, {usuario.nombre}</h2>
      <p>Rol: {usuario.rol}</p>
      {usuario.rol === 'admin' && <p>Tienes acceso completo al sistema</p>}
    </div>
  )
}