export default function ListaHabilidades() {
  const habilidades = ['React', 'JavaScript', 'CSS', 'Node.js', 'Git', 'TypeScript']

  return (
    <div className="card">
      <h3>Habilidades técnicas</h3>
      <p>Total: {habilidades.length}</p>
      <ul>
        {habilidades.map((hab, index) => (
          <li key={index}>{hab}</li>
        ))}
      </ul>
    </div>
  )
}