import React from "react";
import { Todo } from "../models/Todo";
import "./Todo.css";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, deleteTodo, toggleTodo }) => {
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
            <span className={todo.completed ? "completed" : ""}>{todo.text}</span>
          </label>
          <button onClick={() => deleteTodo(todo.id)} className="delete-button">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
