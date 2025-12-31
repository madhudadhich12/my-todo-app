import { Todo } from "../models/Todo";

const TODOS_KEY = "todos";

// ✅ Load todos from localStorage
export const loadTodos = (): Todo[] => {
  const data = localStorage.getItem(TODOS_KEY);
  return data ? JSON.parse(data) : [];
};

// ✅ Save todos to localStorage
export const saveTodos = (todos: Todo[]): void => {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
};
