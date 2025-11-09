import React, { useState } from 'react';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [orden, setOrden] = useState('asc');

  const agregarTarea = (texto) => {
    const nuevaTarea = {
      texto,
      completada: false,
      fecha: new Date()
    };
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas.splice(index, 1);
    setTareas(nuevasTareas);
  };

  const editarTarea = (index, nuevoTexto) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].texto = nuevoTexto;
    setTareas(nuevasTareas);
  };

  const toggleCompletada = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  const filtrarTareas = (nuevoFiltro) => {
    setFiltro(nuevoFiltro);
  };

  const ordenarTareas = (tipo) => {
    setOrden(tipo);
  };

  // Filtrado
  let tareasFiltradas = tareas;
  if (filtro === "Pendientes") {
    tareasFiltradas = tareas.filter((tarea) => !tarea.completada);
  } else if (filtro === "Completadas") {
    tareasFiltradas = tareas.filter((tarea) => tarea.completada);
  }

  // Ordenamiento
  tareasFiltradas = tareasFiltradas.sort((a, b) => {
    if (orden === 'asc') {
      return new Date(a.fecha) - new Date(b.fecha);
    } else {
      return new Date(b.fecha) - new Date(a.fecha);
    }
  });

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">📝 Lista de Tareas</h1>

      <div className="card p-4 shadow">
        <TareaForm agregarTarea={agregarTarea} />
        <Filtros filtrarTareas={filtrarTareas} />

        <div className="d-flex justify-content-center mt-3 gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={() => ordenarTareas('asc')}
          >
            Orden Ascendente
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => ordenarTareas('desc')}
          >
            Orden Descendente
          </button>
        </div>

        <ListaTareas
          tareas={tareasFiltradas}
          eliminarTarea={eliminarTarea}
          editarTarea={editarTarea}
          toggleCompletada={toggleCompletada}
        />
      </div>
    </div>
  );
}

export default App;
