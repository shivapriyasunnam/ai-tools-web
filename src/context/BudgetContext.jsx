import { createContext, useContext, useState, useEffect } from 'react';

export const BudgetContext = createContext(null);

const EXPENSE_CATEGORIES = [
  'Food', 'Transport', 'Housing', 'Healthcare', 'Entertainment',
  'Shopping', 'Education', 'Utilities', 'Travel', 'Personal Care',
  'Subscriptions', 'Dining', 'Groceries', 'Fitness', 'Other',
];

export function BudgetProvider({ children }) {
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('budgets');
    if (saved) setBudgets(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('budgets', JSON.stringify(data));

  const addBudget = (budget) => {
    const newBudget = { ...budget, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const updated = [...budgets, newBudget];
    setBudgets(updated);
    persist(updated);
  };

  const updateBudget = (id, data) => {
    const updated = budgets.map(b => b.id === id ? { ...b, ...data } : b);
    setBudgets(updated);
    persist(updated);
  };

  const deleteBudget = (id) => {
    const updated = budgets.filter(b => b.id !== id);
    setBudgets(updated);
    persist(updated);
  };

  const getTotalBudget = () => budgets.reduce((sum, b) => sum + Number(b.limit), 0);

  const getTotalSpent = (expenses = []) => {
    return budgets.reduce((sum, b) => {
      const spent = expenses
        .filter(e => e.category?.toLowerCase() === b.category?.toLowerCase())
        .reduce((s, e) => s + Number(e.amount), 0);
      return sum + spent;
    }, 0);
  };

  const getTotalRemaining = (expenses = []) => getTotalBudget() - getTotalSpent(expenses);

  const getBudgetStatus = (expenses = []) => {
    return budgets.map(b => {
      const spent = expenses
        .filter(e => e.category?.toLowerCase() === b.category?.toLowerCase())
        .reduce((s, e) => s + Number(e.amount), 0);
      const percentage = b.limit > 0 ? (spent / b.limit) * 100 : 0;
      return {
        ...b,
        spent,
        percentage,
        status: percentage >= 100 ? 'exceeded' : percentage >= 80 ? 'warning' : 'ok',
      };
    });
  };

  return (
    <BudgetContext.Provider value={{
      budgets,
      addBudget,
      updateBudget,
      deleteBudget,
      getTotalBudget,
      getTotalSpent,
      getTotalRemaining,
      getBudgetStatus,
      availableCategories: EXPENSE_CATEGORIES,
    }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  return useContext(BudgetContext);
}
