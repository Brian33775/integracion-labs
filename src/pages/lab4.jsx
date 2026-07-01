import VisorDocumento from '../components/lab4/VisorDocumento';
import TemporizadorPomodoro from '../components/lab4/TemporizadorPomodoro';
import ConfiguracionUsuario from '../components/lab4/ConfiguracionUsuario';

export default function Lab4() {
  return (
    <div>
      <h1>Laboratorio 4 – Efectos y Hooks</h1>
      <div className="lab-section">
        <h2>Ejercicio 1: Visor de Documento</h2>
        <VisorDocumento />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 2: Temporizador Pomodoro</h2>
        <TemporizadorPomodoro />
      </div>
      <div className="lab-section">
        <h2>Ejercicio 3: Configuración de Usuario</h2>
        <ConfiguracionUsuario />
      </div>
    </div>
  );
}