import { createContext, useContext, useState, useEffect } from 'react';

export const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('todos', JSON.stringify(data));

  const addTodo = (todo) => {
    const newTodo = {
      ...todo,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [newTodo, ...todos];
    setTodos(updated);
    persist(updated);
  };

  const updateTodo = (id, data) => {
    const updated = todos.map(t => t.id === id ? { ...t, ...data } : t);
    setTodos(updated);
    persist(updated);
  };

  const deleteTodo = (id) => {
    const updated = todos.filter(t => t.id !== id);
    setTodos(updated);
    persist(updated);
  };

  const toggleComplete = (id) => {
    const updated = todos.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
        : t
    );
    setTodos(updated);
    persist(updated);
  };

  const clearCompleted = () => {
    const updated = todos.filter(t => !t.completed);
    setTodos(updated);
    persist(updated);
  };

  const getTotalTodos = () => todos.length;
  const getCompletedCount = () => todos.filter(t => t.completed).length;
  const getPendingCount = () => todos.filter(t => !t.completed).length;

  return (
    <TodoContext.Provider value={{
      todos, addTodo, updateTodo, deleteTodo, toggleComplete, clearCompleted,
      getTotalTodos, getCompletedCount, getPendingCount,
    }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  return useContext(TodoContext);
}
