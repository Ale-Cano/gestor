import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export default function Tarea({ tarea, columnaId }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: tarea.id,
    data: {
      type: 'tarea',
      tarea,
      columnaId
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-white p-3 rounded-lg border border-fuchsia-200 ${
        isDragging ? 'opacity-50 shadow-lg' : 'shadow hover:shadow-md'
      }`}
    >
      <h4 className="font-medium text-fuchsia-800">{tarea.titulo}</h4>
      {tarea.descripcion && (
        <p className="text-sm text-fuchsia-600 mt-1">{tarea.descripcion}</p>
      )}
      {tarea.responsable && (
        <p className="text-xs text-fuchsia-500 mt-2">
          Responsable: {tarea.responsable}
        </p>
      )}
    </div>
  );
}