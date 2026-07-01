export default function BotonAccion({ texto, variante = 'primario', disabled = false, onClick }) {
  const clases = `btn btn-${variante}`
  return (
    <button className={clases} disabled={disabled} onClick={onClick}>
      {texto}
    </button>
  )
}