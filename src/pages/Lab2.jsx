import Perfil from '../components/lab2/Perfil';
import Clima from '../components/lab2/Clima';
import EstadoPedido from '../components/lab2/EstadoPedido';
import MensajeBienvenida from '../components/lab2/MensajeBienvenida';
import ListaHabilidades from '../components/lab2/ListaHabilidades';
import ListaProductos from '../components/lab2/ListaProductos';
import ListaTareas from '../components/lab2/ListaTareas';
import Tarjeta from '../components/lab2/Tarjeta';
import Dashboard from '../components/lab2/Dashboard';

export default function Lab2() {
  return (
    <div>
      <h1>Laboratorio 2 – Primeros Componentes con JSX</h1>
      <div className="lab-section">
        <h2>Ejercicio 1: Perfil</h2>
        <Perfil />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 2: Clima</h2>
        <Clima />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 3: Estado de Pedido</h2>
        <EstadoPedido />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 4: Mensaje de Bienvenida</h2>
        <MensajeBienvenida />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 5: Lista de Habilidades</h2>
        <ListaHabilidades />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 6: Lista de Productos</h2>
        <ListaProductos />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 7: Lista de Tareas</h2>
        <ListaTareas />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 8: Tarjeta</h2>
        <Tarjeta />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 9: Dashboard</h2>
        <Dashboard />
      </div>
    </div>
  );
}