export default function Alerta({ tipo = 'info', titulo, children }) {
  const iconos = {
    exito: '✅',
    advertencia: '⚠️',
    error: '❌',
    info: 'ℹ️'
  }
  return (
    <div className={`alerta alerta-${tipo}`}>
      <span>{iconos[tipo]}</span>
      <div>
        <strong>{titulo}</strong>
        <div>{children}</div>
      </div>
    </div>
  )
}