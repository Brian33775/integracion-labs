export default function Dashboard() {
  const usuario = { nombre: 'Brian Alex', email: 'brian@mail.com', rol: 'admin' }
  const notificaciones = [
    { id: 1, mensaje: 'Nuevo mensaje', leida: false },
    { id: 2, mensaje: 'Actualización disponible', leida: true },
    { id: 3, mensaje: 'Recordatorio de reunión', leida: false },
    { id: 4, mensaje: 'Cambio de contraseña', leida: true },
  ]
  const actividadReciente = [
    { id: 1, accion: 'Inició sesión', fecha: '2026-06-29 10:00' },
    { id: 2, accion: 'Creó un documento', fecha: '2026-06-28 15:30' },
    { id: 3, accion: 'Envió un correo', fecha: '2026-06-27 09:15' },
  ]

  const noLeidas = notificaciones.filter(n => !n.leida).length

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <section>
        <h3>Información del usuario</h3>
        <p>Nombre: {usuario.nombre}</p>
        <p>Email: {usuario.email}</p>
        <p>Rol: {usuario.rol}</p>
      </section>
      <section>
        <h3>Notificaciones ({noLeidas} no leídas)</h3>
        {notificaciones.length === 0 ? <p>No tienes notificaciones</p> : (
          <ul>
            {notificaciones.map(n => (
              <li key={n.id} style={{ fontWeight: n.leida ? 'normal' : 'bold', opacity: n.leida ? 0.6 : 1 }}>
                {n.mensaje}
              </li>
            ))}
          </ul>
        )}
        {noLeidas === 0 && <p>No tienes notificaciones pendientes</p>}
      </section>
      <section>
        <h3>Actividad Reciente</h3>
        {actividadReciente.length === 0 ? <p>No hay actividad reciente</p> : (
          <ul>
            {actividadReciente.map(a => (
              <li key={a.id}>{a.accion} - {a.fecha}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}