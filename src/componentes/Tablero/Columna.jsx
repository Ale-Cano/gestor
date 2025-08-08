import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Tarea from './Tarea';
import NuevaTarea from './NuevaTarea';

export default function Columna({ columna, proyectoId }) {
  const { setNodeRef } = useDroppable({
    id: columna.id,
    data: {
      type: 'columna',
      columnaId: columna.id
    }
  });

  return (
    <div ref={setNodeRef} className="bg-fuchsia-50 p-4 rounded-lg border border-fuchsia-200">
      <h3 className="font-semibold text-fuchsia-700 mb-3">{columna.titulo}</h3>
      
      <SortableContext 
        items={columna.tareas.map(t => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2 min-h-[100px]">
          {columna.tareas.map((tarea) => (
            <Tarea 
              key={tarea.id} 
              tarea={tarea}
              columnaId={columna.id}
            />
          ))}
        </div>
      </SortableContext>

      <NuevaTarea 
        columnaId={columna.id} 
        proyectoId={proyectoId} 
      />
    </div>
  );
}