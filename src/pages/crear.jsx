import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Crear({ agregarTarea }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [completa, setCompleta] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!titulo || !descripcion) return;
    const nuevaTarea = {
      id: Date.now(),
      titulo,
      descripcion,
      fecha: new Date().toISOString().split("T")[0],
      completa
    };
    agregarTarea(nuevaTarea);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Nueva Tarea</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            type="text"
            className="form-control"
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-control"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
          ></textarea>
        </div>
        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            checked={completa}
            onChange={e => setCompleta(e.target.checked)}
          />
          <label className="form-check-label">Completada</label>
        </div>
        <button type="submit" className="btn btn-primary">Guardar</button>
      </form>
    </div>
  );
}