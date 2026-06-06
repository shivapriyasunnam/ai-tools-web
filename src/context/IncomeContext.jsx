import { createContext, useContext, useState, useEffect } from 'react';

export const IncomeContext = createContext(null);

export function IncomeProvider({ children }) {
  const [incomes, setIncomes] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('incomes');
    if (saved) setIncomes(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('incomes', JSON.stringify(data));

  const addIncome = (income) => {
    const newIncome = { ...income, id: Date.now().toString() };
    const updated = [newIncome, ...incomes];
    setIncomes(updated);
    persist(updated);
  };

  const updateIncome = (id, data) => {
    const updated = incomes.map(i => i.id === id ? { ...i, ...data } : i);
    setIncomes(updated);
    persist(updated);
  };

  const deleteIncome = (id) => {
    const updated = incomes.filter(i => i.id !== id);
    setIncomes(updated);
    persist(updated);
  };

  const getTotalIncome = () => incomes.reduce((sum, i) => sum + Number(i.amount), 0);

  return (
    <IncomeContext.Provider value={{ incomes, addIncome, updateIncome, deleteIncome, getTotalIncome }}>
      {children}
    </IncomeContext.Provider>
  );
}

export function useIncome() {
  return useContext(IncomeContext);
}
