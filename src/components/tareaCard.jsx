import { Link } from "react-router-dom";

export default function TareaCard({ tarea }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{tarea.titulo}</h5>
        <p className="card-text">{tarea.descripcion.substring(0, 50)}...</p>
        <Link to={`/detalle/${tarea.id}`} className="btn btn-primary btn-sm">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}