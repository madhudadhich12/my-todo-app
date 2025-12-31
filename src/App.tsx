import React from "react";
import { useTodos } from "./hooks/useTodos";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo, updateTodo, completedCount } = useTodos();

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "6px" }}>
      <h1 style={{ textAlign: "center" }}>Todo App</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList 
        todos={todos}
        deleteTodo={deleteTodo} 
        toggleTodo={toggleTodo}
        updateTodo={updateTodo}
        />
      <p style={{ marginTop: "10px", textAlign: "center" }}>Completed Todos: {completedCount}</p>
    </div>
  );
}

export default App;
