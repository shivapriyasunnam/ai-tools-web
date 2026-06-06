import { createContext, useContext, useState, useEffect } from 'react';

const RemindersContext = createContext(null);

export function RemindersProvider({ children }) {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('reminders');
    if (saved) setReminders(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('reminders', JSON.stringify(data));

  const addReminder = (reminder) => {
    const newReminder = {
      ...reminder,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    const updated = [newReminder, ...reminders];
    setReminders(updated);
    persist(updated);
    return true;
  };

  const updateReminder = (id, data) => {
    const updated = reminders.map(r => r.id === id ? { ...r, ...data } : r);
    setReminders(updated);
    persist(updated);
  };

  const deleteReminder = (id) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    persist(updated);
  };

  const toggleReminderComplete = (id) => {
    const updated = reminders.map(r =>
      r.id === id ? { ...r, completed: !r.completed } : r
    );
    setReminders(updated);
    persist(updated);
  };

  const getActiveReminders = () => reminders.filter(r => !r.completed);
  const getCompletedReminders = () => reminders.filter(r => r.completed);

  return (
    <RemindersContext.Provider value={{
      reminders, addReminder, updateReminder, deleteReminder,
      toggleReminderComplete, getActiveReminders, getCompletedReminders,
    }}>
      {children}
    </RemindersContext.Provider>
  );
}

export function useReminders() {
  return useContext(RemindersContext);
}
