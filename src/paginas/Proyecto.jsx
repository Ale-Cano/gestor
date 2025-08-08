import { useParams } from 'react-router-dom';
import { useTareas } from '../contextos/TareasContext';
import Tablero from '../componentes/Tablero';

export default function Proyecto() {
  const { id } = useParams();
  const { proyectos } = useTareas();
  const proyecto = proyectos.find(p => p.id === id);

  if (!proyecto) {
    return <div className="p-8 text-center">Proyecto no encontrado</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">{proyecto.nombre}</h1>
      <Tablero proyecto={proyecto} />
    </div>
  );
}