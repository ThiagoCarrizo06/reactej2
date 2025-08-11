import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { tareasIniciales } from "./data/tareas";
import Home from "./pages/home";
import Detalle from "./pages/detalle";
import Crear from "./pages/crear";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

function App() {
  const [tareas, setTareas] = useState(tareasIniciales);

  const agregarTarea = (tarea) => {
    setTareas([...tareas, tarea]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home tareas={tareas} />} />
        <Route path="/detalle/:id" element={<Detalle tareas={tareas} />} />
        <Route path="/crear" element={<Crear agregarTarea={agregarTarea} />} />
      </Routes>
    </Router>
  );
}

export default App;