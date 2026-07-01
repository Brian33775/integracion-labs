import { Routes, Route } from 'react-router-dom';
import NavBar from './components/shared/NavBar';
import Inicio from './pages/Inicio';
import Lab2 from './pages/Lab2';
import Lab3 from './pages/Lab3';
import Lab4 from './pages/Lab4';
import LayoutNotas from './components/lab5/Layout';
import InicioNotas from './pages/lab5/InicioNotas';
import NotasLista from './pages/lab5/NotasLista';
import NuevaNota from './pages/lab5/NuevaNota';
import DetalleNota from './pages/lab5/DetalleNota';
import EditarNota from './pages/lab5/EditarNota';
import NoEncontrada from './pages/lab5/NoEncontrada';
import { NotasProvider } from './context/NotasContext';

function App() {
  return (
    <div className="app-container">
      <NavBar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/lab2" element={<Lab2 />} />
        <Route path="/lab3" element={<Lab3 />} />
        <Route path="/lab4" element={<Lab4 />} />

        {/* Ruta para el laboratorio 5 - notas */}
        <Route path="/notas" element={
          <NotasProvider>
            <LayoutNotas />
          </NotasProvider>
        }>
          <Route index element={<NotasLista />} />
          <Route path="nueva" element={<NuevaNota />} />
          <Route path=":id" element={<DetalleNota />} />
          <Route path=":id/editar" element={<EditarNota />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>

        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </div>
  );
}

export default App;