import { createContext, useContext, useState, useEffect } from 'react';

const QuickNotesContext = createContext(null);

export function QuickNotesProvider({ children }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('quickNotes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('quickNotes', JSON.stringify(data));

  const addNote = (text) => {
    const newNote = { id: Date.now().toString(), text };
    const updated = [newNote, ...notes];
    setNotes(updated);
    persist(updated);
  };

  const editNote = (id, text) => {
    const updated = notes.map(n => n.id === id ? { ...n, text } : n);
    setNotes(updated);
    persist(updated);
  };

  const deleteNote = (id) => {
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    persist(updated);
  };

  return (
    <QuickNotesContext.Provider value={{ notes, addNote, editNote, deleteNote }}>
      {children}
    </QuickNotesContext.Provider>
  );
}

export function useQuickNotes() {
  return useContext(QuickNotesContext);
}
