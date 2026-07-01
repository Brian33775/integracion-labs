import { useState } from 'react'
import BotonAccion from './BotonAccion'
import Alerta from './Alerta'

export default function Contador() {
  const [valor, setValor] = useState(0)

  const decrementar = () => setValor(v => v - 1)
  const incrementar = () => setValor(v => v + 1)
  const incrementar5 = () => setValor(v => v + 5)
  const reiniciar = () => setValor(0)

  return (
    <div className="card">
      <h2>Contador: {valor}</h2>
      <div className="flex">
        <BotonAccion texto="-1" variante="secundario" disabled={valor === 0} onClick={decrementar} />
        <BotonAccion texto="+1" variante="primario" onClick={incrementar} />
        <BotonAccion texto="+5" variante="primario" onClick={incrementar5} />
        <BotonAccion texto="Reiniciar" variante="peligro" onClick={reiniciar} />
      </div>
      {valor === 0 && <Alerta tipo="info" titulo="Info">El contador está en cero</Alerta>}
      {valor > 10 && <Alerta tipo="advertencia" titulo="¡Cuidado!">¡Valor alto!</Alerta>}
    </div>
  )
}