import ListaProyectos from '../componentes/ListaProyectos';

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Gestor de Tareas</h1>
      <ListaProyectos />
    </div>
  );
}