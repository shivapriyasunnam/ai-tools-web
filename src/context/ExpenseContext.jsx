import { createContext, useContext, useState, useEffect } from 'react';

export const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('expenses', JSON.stringify(data));

  const addExpense = (expense) => {
    const newExpense = { ...expense, id: Date.now().toString() };
    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    persist(updated);
  };

  const addMultipleExpenses = (newExpenses) => {
    const tagged = newExpenses.map((e, i) => ({ ...e, id: `${Date.now()}-${i}` }));
    const updated = [...tagged, ...expenses];
    setExpenses(updated);
    persist(updated);
  };

  const updateExpense = (id, data) => {
    const updated = expenses.map(e => e.id === id ? { ...e, ...data } : e);
    setExpenses(updated);
    persist(updated);
  };

  const deleteExpense = (id) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    persist(updated);
  };

  const getTotal = () => expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const getTotalByCategory = () => {
    return expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {});
  };

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, addMultipleExpenses, updateExpense, deleteExpense, getTotal, getTotalByCategory }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}
