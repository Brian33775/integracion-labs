import Alerta from '../components/lab3/Alerta';
import Acordeon from '../components/lab3/Acordeon';
import BotonAccion from '../components/lab3/BotonAccion';
import Modal from '../components/lab3/Modal';
import Contador from '../components/lab3/Contador';
import ListaContactos from '../components/lab3/ListaContactos';
import FormularioEvento from '../components/lab3/FormularioEvento';

export default function Lab3() {
  return (
    <div>
      <h1>Laboratorio 3 – Props, Estado y Eventos</h1>
      <div className="lab-section">
        <h2>Ejercicio 1: Alerta y Acordeón</h2>
        <Alerta tipo="exito" titulo="Éxito">Contenido de éxito</Alerta>
        <Alerta tipo="advertencia" titulo="Advertencia">Cuidado con esto</Alerta>
        <Alerta tipo="error" titulo="Error">Algo salió mal</Alerta>
        <Alerta tipo="info" titulo="Información">Aquí tienes un dato</Alerta>
        <Acordeon titulo="Acordeón 1">
          <p>Contenido del acordeón 1</p>
        </Acordeon>
        <Acordeon titulo="Acordeón 2">
          <p>Otro contenido</p>
        </Acordeon>
      </div>
      <div className="lab-section">
        <h2>Ejercicio 2: Contador con Modal</h2>
        <Contador />
        {/* Puedes añadir un modal de ejemplo aquí si quieres */}
      </div>
      <div className="lab-section">
        <h2>Ejercicio 3: Lista de Contactos</h2>
        <ListaContactos />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 4: Formulario de Evento</h2>
        <FormularioEvento />
      </div>
    </div>
  );
}