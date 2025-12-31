import React, { useState, useRef, useEffect } from "react";
import { Todo } from "../models/Todo";
import "./Todo.css";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, newText: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  deleteTodo,
  toggleTodo,
  updateTodo,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when entering edit mode
  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editingId]);

  // Start editing a todo
  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  // Save edited todo
  const handleSave = (id: string) => {
    if (editText.trim() === "") return; // prevent empty text
    updateTodo(id, editText);
    setEditingId(null);
  };

  if (todos.length === 0) return <p className="todo-empty">No todos yet!</p>;

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className="todo-item">
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            {editingId === todo.id ? (
              <input
                ref={inputRef}
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") handleSave(todo.id);
                }}
              />
            ) : (
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
              </span>
            )}
          </label>

          {editingId === todo.id ? (
            <button onClick={() => handleSave(todo.id)}>Save</button>
          ) : (
            <button onClick={() => handleEdit(todo)}>Edit</button>
          )}

          <button
            onClick={() => deleteTodo(todo.id)}
            className="delete-button"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
