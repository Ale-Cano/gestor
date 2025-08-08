import { useState } from 'react';
import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core';
import { useTareas } from '../../contextos/TareasContext';
import Columna from './Columna';
import Tarea from './Tarea';

export default function Tablero({ proyecto }) {
  const [activeTask, setActiveTask] = useState(null);
  const { moverTarea } = useTareas();

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveTask(active.data.current?.tarea);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const tareaId = active.id;
    const columnaOrigenId = active.data.current?.columnaId;
    const columnaDestinoId = over.data.current?.columnaId || over.id;

    if (columnaOrigenId === columnaDestinoId) return;

    moverTarea({
      proyectoId: proyecto.id,
      tareaId,
      columnaOrigenId,
      columnaDestinoId
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-fuchsia-700 mb-6">{proyecto.nombre}</h2>
      
      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {proyecto.columnas.map((columna) => (
            <Columna 
              key={columna.id}
              columna={columna}
              proyectoId={proyecto.id}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask && (
            <Tarea tarea={activeTask} className="shadow-xl rotate-2" />
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}