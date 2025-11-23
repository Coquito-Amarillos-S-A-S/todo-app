import { useEffect, useState } from "react";
import TodoItem from "../components/TodoItem";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { Link } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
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
  };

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

  const deleteTodo = async (id) => {
    if (!confirm("¿Eliminar este todo?")) return;

    await fetch(`http://localhost:3001/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) return <Loading />;
}
