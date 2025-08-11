import { useParams, Link } from "react-router-dom";

export default function Detalle({ tareas }) {
  const { id } = useParams();
  const tarea = tareas.find(t => t.id === parseInt(id));

  if (!tarea) {
    return (
      <div className="container mt-4">
        <h3>Tarea no encontrada</h3>
        <Link to="/" className="btn btn-secondary mt-2">Volver</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>{tarea.titulo}</h2>
      <p>{tarea.descripcion}</p>
      <p><strong>Fecha:</strong> {tarea.fecha}</p>
      <p>
        <strong>Estado:</strong> 
        {tarea.completa ? " Completa ✅" : " Incompleta ❌"}
      </p>
      <Link to="/" className="btn btn-secondary mt-2">Volver</Link>
    </div>
  );
}
