import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddTodo() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("El título es obligatorio");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false }),
      });

      if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

      // opcional: const data = await res.json();
      setLoading(false);
      nav("/todos");
    } catch (err) {
      setLoading(false);
      alert("No se pudo guardar la tarea: " + err.message);
    }
  };

  return (
    <div>
      <h2>Agregar Todo</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </form>
    </div>
  );
}
