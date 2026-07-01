export default function Modal({ titulo, abierto, children }) {
  if (!abierto) return null
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{titulo}</h3>
        {children}
      </div>
    </div>
  )
}