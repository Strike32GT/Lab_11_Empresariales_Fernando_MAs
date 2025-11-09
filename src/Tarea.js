import React, { useState } from 'react';

function Tarea({ texto, completada, fecha, onDelete, onEdit, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(texto);

  const handleSaveClick = () => {
    if (editedText.trim() === "") return;
    onEdit(editedText);
    setIsEditing(false);
  };

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <input
          type="checkbox"
          className="form-check-input me-2"
          checked={completada}
          onChange={onToggleCompletada}
        />
        {isEditing ? (
          <>
            <input
              type="text"
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="form-control d-inline-block w-auto"
            />
            <button className="btn btn-sm btn-primary ms-2" onClick={handleSaveClick}>Guardar</button>
          </>
        ) : (
          <>
            <span style={{ textDecoration: completada ? 'line-through' : 'none' }}>
              {texto}
            </span>
            <small className="text-muted d-block">
              {new Date(fecha).toLocaleString()}
            </small>
          </>
        )}
      </div>
      {!isEditing && (
        <div>
          <button className="btn btn-sm btn-outline-danger me-2" onClick={onDelete}>Eliminar</button>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => setIsEditing(true)}>Editar</button>
        </div>
      )}
    </li>
  );
}

export default Tarea;
