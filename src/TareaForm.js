import React, { useState } from 'react';

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (texto.trim() === "") {
      setError("⚠️ La tarea no puede estar vacía.");
      return;
    }
    if (texto.length > 100) {
      setError("⚠️ La tarea no puede tener más de 100 caracteres.");
      return;
    }

    setError("");
    agregarTarea(texto);
    setTexto("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Añadir tarea..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button className="btn btn-success" type="submit">
          Agregar
        </button>
      </div>
      {error && <small className="text-danger mt-1 d-block">{error}</small>}
    </form>
  );
}

export default TareaForm;
