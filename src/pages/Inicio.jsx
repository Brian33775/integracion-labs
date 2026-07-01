export default function Inicio() {
  return (
    <div>
      <h1>Bienvenido a la Integración de Laboratorios</h1>
      <p>Selecciona un laboratorio en el menú superior para ver sus ejercicios.</p>
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Contenido:</h3>
        <ul>
          <li><strong>Lab 2:</strong> Componentes básicos con JSX, condicionales, listas.</li>
          <li><strong>Lab 3:</strong> Props, children, estado, eventos, formularios controlados.</li>
          <li><strong>Lab 4:</strong> useEffect, localStorage, custom hooks.</li>
          <li><strong>Lab 5:</strong> Context API, useReducer, React Router – App de Notas.</li>
        </ul>
      </div>
    </div>
  )
}