import { useState, useEffect } from 'react'
import BotonAccion from '../lab3/BotonAccion'

export default function VisorDocumento() {
  const [contador, setContador] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.title = `Contador: ${contador} - Mi App`
    return () => {
      document.title = 'Mi App'
    }
  }, [contador])

  if (!visible) return null

  return (
    <div className="card">
      <h3>Visor de Documento</h3>
      <p>Contador: {contador}</p>
      <div className="flex">
        <BotonAccion texto="Incrementar" variante="primario" onClick={() => setContador(c => c + 1)} />
        <BotonAccion texto="Decrementar" variante="secundario" onClick={() => setContador(c => c - 1)} />
        <BotonAccion texto="Simular desmontaje" variante="peligro" onClick={() => setVisible(false)} />
      </div>
    </div>
  )
}