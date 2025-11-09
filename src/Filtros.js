import React from 'react';

function Filtros({ filtrarTareas }) {
  return (
    <div className="d-flex justify-content-center gap-2 mb-3">
      <button className="btn btn-outline-secondary" onClick={() => filtrarTareas("Todas")}>Todas</button>
      <button className="btn btn-outline-secondary" onClick={() => filtrarTareas("Pendientes")}>Pendientes</button>
      <button className="btn btn-outline-secondary" onClick={() => filtrarTareas("Completadas")}>Completadas</button>
    </div>
  );
}

export default Filtros;
