import { useState, useEffect, useCallback, useMemo } from "react";
import { Todo } from "../models/Todo";
import { loadTodos, saveTodos } from "../services/todoStorage";

export const useTodos = () => {
 
  const [todos, setTodos] = useState<Todo[]>([]);

  //Read on loading
  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  // Create
  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = { id: Date.now().toString(), text, completed: false };
    const updated = [...todos, newTodo];
    setTodos(updated);
    saveTodos(updated);
  }, [todos]);
  // Delete
  const deleteTodo = useCallback((id: string) => {
    const updated = todos.filter(todo => todo.id !== id);
    setTodos(updated);
    saveTodos(updated);
  }, [todos]);

  //Toggle complete
  const toggleTodo = useCallback((id: string) => {
    const updated = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
    saveTodos(updated);
  }, [todos]);
  
// Update
  const updateTodo = useCallback((id: string, newText: string) =>{
      const updated = todos.map(todo =>
        todo.id == id ? {...todo, text: newText} : todo
      );
      setTodos(updated);
      saveTodos(updated);
  },[todos]);
  
  const completedCount = useMemo(() => todos.filter(t => t.completed).length, [todos]);

  return { todos, addTodo, deleteTodo, toggleTodo, updateTodo, completedCount };
};
