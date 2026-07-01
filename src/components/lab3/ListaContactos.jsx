import { useState } from 'react'
import Modal from './Modal'
import BotonAccion from './BotonAccion'
import Alerta from './Alerta'

export default function ListaContactos() {
  const [contactos, setContactos] = useState([
    { id: 1, nombre: 'Laura', telefono: '123456789', favorito: true },
    { id: 2, nombre: 'Pedro', telefono: '987654321', favorito: false },
    { id: 3, nombre: 'Sofía', telefono: '456123789', favorito: true },
    { id: 4, nombre: 'Jorge', telefono: '789456123', favorito: false },
    { id: 5, nombre: 'Ana', telefono: '321654987', favorito: false },
  ])
  const [busqueda, setBusqueda] = useState('')
  const [mostrarFav, setMostrarFav] = useState(false)
  const [eliminarId, setEliminarId] = useState(null)

  const filtrar = contactos.filter(c => {
    const match = c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                  c.telefono.includes(busqueda)
    if (mostrarFav) return match && c.favorito
    return match
  })

  const toggleFav = (id) => {
    setContactos(prev => prev.map(c =>
      c.id === id ? { ...c, favorito: !c.favorito } : c
    ))
  }

  const eliminar = (id) => {
    setContactos(prev => prev.filter(c => c.id !== id))
    setEliminarId(null)
  }

  const totalFav = contactos.filter(c => c.favorito).length

  return (
    <div className="card">
      <input
        type="text"
        placeholder="Buscar por nombre o teléfono..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="mb-2"
      />
      <div className="flex mb-2">
        <BotonAccion texto={mostrarFav ? 'Mostrar todos' : 'Solo favoritos'} variante="secundario" onClick={() => setMostrarFav(!mostrarFav)} />
      </div>
      <p>Favoritos: {totalFav} / {contactos.length} | Resultados: {filtrar.length}</p>
      {filtrar.length === 0 && <Alerta tipo="info" titulo="Sin resultados">No se encontraron contactos</Alerta>}
      <ul>
        {filtrar.map(c => (
          <li key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0' }}>
            <span>
              {c.nombre} - {c.telefono}
              <span style={{ marginLeft: '1rem', cursor: 'pointer' }} onClick={() => toggleFav(c.id)}>
                {c.favorito ? '⭐' : '☆'}
              </span>
            </span>
            <BotonAccion texto="Eliminar" variante="peligro" onClick={() => setEliminarId(c.id)} />
          </li>
        ))}
      </ul>
      <Modal abierto={eliminarId !== null} titulo="Confirmar eliminación">
        <p>¿Estás seguro de eliminar a {contactos.find(c => c.id === eliminarId)?.nombre}?</p>
        <div className="flex">
          <BotonAccion texto="Cancelar" variante="secundario" onClick={() => setEliminarId(null)} />
          <BotonAccion texto="Eliminar" variante="peligro" onClick={() => eliminar(eliminarId)} />
        </div>
      </Modal>
    </div>
  )
}