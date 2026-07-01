export default function EstadoPedido() {
  const estado = 'enviado' // cambia a 'pendiente', 'entregado', 'cancelado'

  let icono, mensaje
  if (estado === 'pendiente') {
    icono = '⏳'
    mensaje = 'Tu pedido está siendo procesado'
  } else if (estado === 'enviado') {
    icono = '📦'
    mensaje = 'Tu pedido está en camino'
  } else if (estado === 'entregado') {
    icono = '✅'
    mensaje = 'Tu pedido ha sido entregado'
  } else if (estado === 'cancelado') {
    icono = '❌'
    mensaje = 'Tu pedido fue cancelado'
  }

  return (
    <div className="card">
      <p>{icono} {mensaje}</p>
      {estado === 'enviado' && <p>Tiempo estimado de entrega: 2-3 días hábiles</p>}
    </div>
  )
}