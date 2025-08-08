import { useState } from 'react';
import { useTareas } from '../../contextos/TareasContext';

export default function NuevaTarea({ columnaId, proyectoId }) {
  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    responsable: ''
  });
  const { agregarTarea } = useTareas();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim()) return;
    
    agregarTarea({
      proyectoId,
      columnaId,
      titulo: form.titulo,
      descripcion: form.descripcion,
      responsable: form.responsable
    });
    
    setForm({ titulo: '', descripcion: '', responsable: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 p-3 bg-fuchsia-50 rounded-lg">
      <input
        type="text"
        placeholder="Título *"
        value={form.titulo}
        onChange={(e) => setForm({...form, titulo: e.target.value})}
        className="w-full p-2 mb-2 rounded border border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
        required
      />
      <textarea
        placeholder="Descripción"
        value={form.descripcion}
        onChange={(e) => setForm({...form, descripcion: e.target.value})}
        className="w-full p-2 mb-2 rounded border border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
        rows="2"
      />
      <input
        type="text"
        placeholder="Responsable"
        value={form.responsable}
        onChange={(e) => setForm({...form, responsable: e.target.value})}
        className="w-full p-2 mb-2 rounded border border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
      />
      <button 
        type="submit"
        className="w-full py-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-700 transition-colors"
      >
        + Agregar Tarea
      </button>
    </form>
  );
}