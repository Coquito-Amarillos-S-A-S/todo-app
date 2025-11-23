import { useEffect, useState, useCallback } from "react";
import TodoItem from "../components/TodoItem";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { Link } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Versión profesional: fetchTodos con useCallback
  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3001/todos");
      if (!res.ok) throw new Error("Error cargando los todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []); // ← Array vacío para que no cambie en cada render

  // Ejecutar solo una vez al montar
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Cambiar estado completado/pendiente
  const toggleTodo = async (todo) => {
    await fetch(`http://localhost:3001/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });

    setTodos((prev) =>
      prev.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Eliminar todo
  const deleteTodo = async (id) => {
    if (!confirm("¿Eliminar este todo?")) return;

    await fetch(`http://localhost:3001/todos/${id}`, {
      method: "DELETE",
    });

    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage msg={error} />;

  return (
    <section>
      <h1>Lista de Todos</h1>
      <Link to="/add">➕ Crear nuevo Todo</Link>

      {todos.length === 0 ? (
        <p>No hay todos aún</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => toggleTodo(todo)}
            onDelete={() => deleteTodo(todo.id)}
          />
        ))
      )}
    </section>
  );
}
