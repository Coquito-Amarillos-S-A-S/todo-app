import { Link } from "react-router-dom";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <div className={`todo-text ${todo.completed ? "done" : ""}`}>
        {todo.title}
      </div>

      <div className="todo-buttons">
        <input type="checkbox" checked={todo.completed} onChange={onToggle} />

        <Link to={`/edit/${todo.id}`} className="btn-edit">
          Editar
        </Link>

        <button className="btn-delete" onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </li>
  );
}
