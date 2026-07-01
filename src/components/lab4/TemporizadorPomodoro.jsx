import { useState, useEffect } from 'react'
import BotonAccion from '../lab3/BotonAccion'

export default function TemporizadorPomodoro() {
  const [segundos, setSegundos] = useState(1500) // 25 min
  const [activo, setActivo] = useState(false)
  const [alarma, setAlarma] = useState(false)

  useEffect(() => {
    let intervalo
    if (activo && segundos > 0) {
      intervalo = setInterval(() => {
        setSegundos(s => s - 1)
      }, 1000)
    } else if (segundos === 0 && activo) {
      setActivo(false)
      setAlarma(true)
    }
    return () => clearInterval(intervalo)
  }, [activo, segundos])

  const formatear = (s) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="card">
      <h2>Temporizador Pomodoro</h2>
      <p style={{ fontSize: '2rem' }}>{formatear(segundos)}</p>
      {alarma && <Alerta tipo="info" titulo="¡Tiempo terminado!">El temporizador ha finalizado.</Alerta>}
      <div className="flex">
        <BotonAccion texto="Iniciar" variante="primario" onClick={() => { setActivo(true); setAlarma(false) }} disabled={activo || segundos === 0} />
        <BotonAccion texto="Pausar" variante="secundario" onClick={() => setActivo(false)} disabled={!activo} />
        <BotonAccion texto="Reiniciar" variante="peligro" onClick={() => { setActivo(false); setSegundos(1500); setAlarma(false) }} />
      </div>
    </div>
  )
}