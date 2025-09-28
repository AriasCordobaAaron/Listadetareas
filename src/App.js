import { useState } from "react";
import "./App.css";
// asegurate de poner la imagen en /src o /public

function ListaDeTareasBonita() {
  const [tareas, setTareas] = useState([]);
  const [nueva, setNueva] = useState("");

  const agregar = () => {
    if (nueva.trim() === "") return;
    setTareas([...tareas, nueva.trim()]);
    setNueva("");
  };

  const eliminar = (i) => {
    setTareas(tareas.filter((_, idx) => idx !== i));
  };

  return (
    <div className="td-container">
      <h2 className="td-header">✨ Lista Pixel-Art ✨</h2>
      <div className="td-input-wrapper">
        <input
          type="text"
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          placeholder="Escribe tu misión..."
          className="td-input"
        />
        <button onClick={agregar} className="td-btn-agregar">
          Añadir
        </button>
      </div>

      {tareas.length === 0 ? (
        <p className="td-empty-msg">🌸 No hay misiones cargadas 🌸</p>
      ) : (
        <ul className="td-lista">
          {tareas.map((t, i) => (
            <li key={i} className="td-item">
              <span>{t}</span>
              <button
                onClick={() => eliminar(i)}
                className="td-btn-eliminar"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaDeTareasBonita;
