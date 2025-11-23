# Todo App (React + Vite)

Aplicación de ejemplo para gestionar tareas (Todos) construida con React y Vite. Usa `json-server` como API local para persistir los datos en `db.json`.

**Estado:** Proyecto de práctica / demo

**Requisitos:**

- Node.js (>=16 recomendado)
- npm (v8+)

**Instalación rápida**

```powershell
Set-Location -LiteralPath "C:/ruta/al/proyecto/todo-app"
npm install
```

**Scripts útiles**

- `npm run dev` : inicia Vite (servidor de desarrollo)
- `npm run build`: construye la app para producción
- `npm run preview`: sirve la build localmente
- `npm run server`: (opcional) inicia `json-server` en el puerto `3001` (usa `db.json`)

**Ejecución (recomendado)**

1. En una terminal, inicia la API local:

```powershell
Set-Location -LiteralPath "C:/Users/ch769/OneDrive/Desktop/Todo App/todo-app"
npx json-server --watch db.json --port 3001
```

2. En otra terminal, inicia la app:

```powershell
Set-Location -LiteralPath "C:/Users/ch769/OneDrive/Desktop/Todo App/todo-app"
npm run dev
```

3. Abre la URL que muestre Vite (ej. `http://localhost:5173` o `:5174`) en el navegador.

**Estructura principal**

- `index.html` : punto de entrada HTML
- `src/main.jsx` : arranque de React (importa `index.css` y `App.css`)
- `src/App.jsx` : rutas y layout principal
- `src/pages/` : vistas (`Home.jsx`, `Todos.jsx`, `AddTodo.jsx`, `EditTodo.jsx`)
- `src/components/` : componentes reutilizables (`TodoItem.jsx`, `Loading.jsx`, `ErrorMessage.jsx`)
- `db.json` : base de datos JSON usada por `json-server`

**Rutas importantes**

- `/` : Inicio
- `/todos` : Lista de todos
- `/add` : Agregar todo
- `/edit/:id` : Editar un todo existente

**Cómo funciona la API local**

- Endpoints proporcionados por `json-server` (por defecto):
  - `GET /todos` : lista de tareas
  - `GET /todos/:id` : obtener una tarea
  - `POST /todos` : crear una tarea
  - `PATCH /todos/:id` : actualizar una tarea
  - `DELETE /todos/:id` : eliminar una tarea

**Problemas comunes y soluciones**

- **Failed to fetch al guardar/editar**: asegúrate de que `json-server` está corriendo en `http://localhost:3001`. Si no lo iniciaste, ejecuta:

```powershell
npx json-server --watch db.json --port 3001

```
