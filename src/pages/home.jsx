import { Link } from "react-router-dom";
import TareaCard from "../components/tareaCard";

export default function Home({ tareas }) {
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Lista de Tareas</h2>
        <Link to="/crear" className="btn btn-success">
          + Nueva Tarea
        </Link>
      </div>
      {tareas.map(t => (
        <TareaCard key={t.id} tarea={t} />
      ))}
    </div>
  );
}