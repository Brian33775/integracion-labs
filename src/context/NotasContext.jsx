import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useNotification } from '../hooks/useNotification';

const NotasContext = createContext();

const estadoInicial = {
  notas: [
    {
      id: Date.now().toString(),
      titulo: 'Plan de estudio React',
      contenido: 'Revisar hooks, Context API, useReducer y React Router en el proyecto de notas.',
      categoria: 'estudio',
      fijada: true,
      fechaCreacion: new Date().toISOString()
    },
    {
      id: (Date.now() + 1).toString(),
      titulo: 'Comprar regalos',
      contenido: 'Comprar detalles para el cumpleaños y enviar invitaciones por correo.',
      categoria: 'personal',
      fijada: true,
      fechaCreacion: new Date().toISOString()
    },
    {
      id: (Date.now() + 2).toString(),
      titulo: 'Reunión de trabajo',
      contenido: 'Preparar agenda para la reunión de equipo y compartir los objetivos del proyecto.',
      categoria: 'trabajo',
      fijada: false,
      fechaCreacion: new Date().toISOString()
    },
    {
      id: (Date.now() + 3).toString(),
      titulo: 'Ideas para la app',
      contenido: 'Generar ideas para una app de notas con filtros, etiquetas y navegación entre vistas.',
      categoria: 'ideas',
      fijada: false,
      fechaCreacion: new Date().toISOString()
    },
    {
      id: (Date.now() + 4).toString(),
      titulo: 'Ejercicio diario',
      contenido: 'Hacer 30 minutos de ejercicio y revisar los conceptos aprendidos en clase.',
      categoria: 'personal',
      fijada: false,
      fechaCreacion: new Date().toISOString()
    }
  ],
  filtroCategoria: 'todas',
  busqueda: ''
};

function reducer(state, action) {
  switch (action.type) {
    case 'AGREGAR_NOTA':
      return { ...state, notas: [...state.notas, action.payload] };
    case 'ELIMINAR_NOTA':
      return { ...state, notas: state.notas.filter(n => n.id !== action.payload) };
    case 'EDITAR_NOTA':
      return {
        ...state,
        notas: state.notas.map(n =>
          n.id === action.payload.id ? { ...n, ...action.payload.datos } : n
        )
      };
    case 'TOGGLE_FIJADA':
      return {
        ...state,
        notas: state.notas.map(n =>
          n.id === action.payload ? { ...n, fijada: !n.fijada } : n
        )
      };
    case 'CAMBIAR_FILTRO':
      return { ...state, filtroCategoria: action.payload };
    case 'CAMBIAR_BUSQUEDA':
      return { ...state, busqueda: action.payload };
    default:
      return state;
  }
}

export function NotasProvider({ children }) {
  // Si tienes useLocalStorage, úsalo para persistir
  const [persistencia, setPersistencia] = useLocalStorage('notas-app', estadoInicial);
  const [state, dispatch] = useReducer(reducer, persistencia);

  // Sincroniza con localStorage cada vez que cambie el estado
  useEffect(() => {
    setPersistencia(state);
  }, [state, setPersistencia]);

  const { notificacion, mostrar } = useNotification();

  const acciones = {
    agregarNota: (nota) => {
      dispatch({ type: 'AGREGAR_NOTA', payload: nota });
      mostrar('Nota agregada correctamente.', 'success');
    },
    eliminarNota: (id) => {
      dispatch({ type: 'ELIMINAR_NOTA', payload: id });
      mostrar('Nota eliminada.', 'error');
    },
    editarNota: (id, datos) => {
      dispatch({ type: 'EDITAR_NOTA', payload: { id, datos } });
      mostrar('Nota actualizada correctamente.', 'success');
    },
    toggleFijada: (id) => {
      const nota = state.notas.find((nota) => nota.id === id);
      dispatch({ type: 'TOGGLE_FIJADA', payload: id });
      if (nota?.fijada) {
        mostrar('Nota desfijada.', 'info');
      } else {
        mostrar('Nota fijada.', 'success');
      }
    },
    cambiarFiltro: (filtro) => dispatch({ type: 'CAMBIAR_FILTRO', payload: filtro }),
    cambiarBusqueda: (texto) => dispatch({ type: 'CAMBIAR_BUSQUEDA', payload: texto })
  };

  return (
    <NotasContext.Provider value={{ state, notificacion, ...acciones }}>
      {children}
    </NotasContext.Provider>
  );
}

export function useNotas() {
  const ctx = useContext(NotasContext);
  if (!ctx) throw new Error('useNotas debe usarse dentro de NotasProvider');
  return ctx;
}