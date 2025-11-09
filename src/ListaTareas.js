import React from 'react';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  return (
    <ul className="list-group mt-3">
      {tareas.length === 0 ? (
        <li className="list-group-item text-center text-muted">
          No hay tareas disponibles
        </li>
      ) : (
        tareas.map((tarea, index) => (
          <Tarea
            key={index}
            texto={tarea.texto}
            completada={tarea.completada}
            fecha={tarea.fecha}
            onDelete={() => eliminarTarea(index)}
            onEdit={(nuevoTexto) => editarTarea(index, nuevoTexto)}
            onToggleCompletada={() => toggleCompletada(index)}
          />
        ))
      )}
    </ul>
  );
}

export default ListaTareas;
