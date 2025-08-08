import { Link } from 'react-router-dom';
import { useTareas } from '../../contextos/TareasContext';

export default function ListaProyectos() {
  const { proyectos, agregarProyecto } = useTareas();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-fuchsia-800 mb-8">Mis Proyectos</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {proyectos.map((proyecto) => (
          <Link
            key={proyecto.id}
            to={`/proyecto/${proyecto.id}`}
            className="block bg-fuchsia-50 p-6 rounded-xl hover:shadow-md transition-shadow border border-fuchsia-200"
          >
            <h2 className="text-xl font-semibold text-fuchsia-700 mb-2">{proyecto.nombre}</h2>
            <div className="text-sm text-fuchsia-600">
              <p>Tareas: {proyecto.columnas.reduce((total, col) => total + col.tareas.length, 0)}</p>
              <p>Columnas: {proyecto.columnas.length}</p>
            </div>
          </Link>
        ))}
      </div>

      <button
        onClick={() => {
          const nombre = prompt('Nombre del nuevo proyecto:');
          if (nombre) agregarProyecto(nombre);
        }}
        className="px-4 py-2 bg-fuchsia-500 text-white rounded-lg hover:bg-fuchsia-600"
      >
        + Nuevo Proyecto
      </button>
    </div>
  );
}