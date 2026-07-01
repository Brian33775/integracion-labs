export default function ListaProductos() {
  const productos = [
    { id: 1, nombre: 'Laptop', precio: 1200.5, disponible: true },
    { id: 2, nombre: 'Mouse', precio: 25.99, disponible: false },
    { id: 3, nombre: 'Teclado', precio: 89.0, disponible: true },
    { id: 4, nombre: 'Monitor', precio: 350.75, disponible: false },
    { id: 5, nombre: 'Webcam', precio: 45.3, disponible: true },
  ]

  return (
    <div className="card">
      <table>
        <thead>
          <tr><th>Nombre</th><th>Precio</th><th>Estado</th></tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>${p.precio.toFixed(2)}</td>
              <td style={{ color: p.disponible ? 'green' : 'red' }}>
                {p.disponible ? 'Disponible' : 'Agotado'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}