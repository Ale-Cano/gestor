import { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TareasContext = createContext();

const initialState = {
  proyectos: [
    {
      id: '1',
      nombre: 'Proyecto Inicial',
      columnas: [
        { 
          id: 'pendiente', 
          titulo: 'Pendiente', 
          tareas: [
            { id: uuidv4(), titulo: 'Diseñar interfaz', descripcion: 'Crear wireframes', responsable: '' }
          ] 
        },
        { 
          id: 'progreso', 
          titulo: 'En Progreso', 
          tareas: [] 
        },
        { 
          id: 'completado', 
          titulo: 'Completado', 
          tareas: [] 
        }
      ]
    }
  ]
};

const tareasReducer = (state, action) => {
  switch (action.type) {
    case 'AGREGAR_PROYECTO':
      return {
        ...state,
        proyectos: [...state.proyectos, {
          id: uuidv4(),
          nombre: action.payload,
          columnas: initialState.proyectos[0].columnas.map(col => ({ ...col, tareas: [] }))
        }]
      };

    case 'AGREGAR_TAREA':
      return {
        ...state,
        proyectos: state.proyectos.map(proyecto => 
          proyecto.id === action.payload.proyectoId
            ? {
                ...proyecto,
                columnas: proyecto.columnas.map(columna =>
                  columna.id === action.payload.columnaId
                    ? {
                        ...columna,
                        tareas: [...columna.tareas, {
                          id: uuidv4(),
                          titulo: action.payload.titulo,
                          descripcion: action.payload.descripcion,
                          responsable: action.payload.responsable
                        }]
                      }
                    : columna
                )
              }
            : proyecto
        )
      };

    case 'MOVER_TAREA':
      const { proyectoId, tareaId, columnaOrigenId, columnaDestinoId } = action.payload;
      
      return {
        ...state,
        proyectos: state.proyectos.map(proyecto => {
          if (proyecto.id !== proyectoId) return proyecto;
          
          let tareaMovida = null;
          
          const nuevasColumnas = proyecto.columnas.map(columna => {
            if (columna.id === columnaOrigenId) {
              tareaMovida = columna.tareas.find(t => t.id === tareaId);
              return {
                ...columna,
                tareas: columna.tareas.filter(t => t.id !== tareaId)
              };
            }
            return columna;
          });
          
          return {
            ...proyecto,
            columnas: nuevasColumnas.map(columna => {
              if (columna.id === columnaDestinoId && tareaMovida) {
                return {
                  ...columna,
                  tareas: [...columna.tareas, tareaMovida]
                };
              }
              return columna;
            })
          };
        })
      };

    default:
      return state;
  }
};

export const TareasProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tareasReducer, initialState);

  const agregarProyecto = (nombre) => {
    dispatch({ type: 'AGREGAR_PROYECTO', payload: nombre });
  };

  const agregarTarea = ({ proyectoId, columnaId, titulo, descripcion, responsable }) => {
    dispatch({ 
      type: 'AGREGAR_TAREA', 
      payload: { proyectoId, columnaId, titulo, descripcion, responsable } 
    });
  };

  const moverTarea = ({ proyectoId, tareaId, columnaOrigenId, columnaDestinoId }) => {
    dispatch({
      type: 'MOVER_TAREA',
      payload: { proyectoId, tareaId, columnaOrigenId, columnaDestinoId }
    });
  };

  const obtenerProyecto = (id) => {
    return state.proyectos.find(proyecto => proyecto.id === id);
  };

  return (
    <TareasContext.Provider 
      value={{
        proyectos: state.proyectos,
        agregarProyecto,
        agregarTarea,
        moverTarea,
        obtenerProyecto
      }}
    >
      {children}
    </TareasContext.Provider>
  );
};

export const useTareas = () => useContext(TareasContext);