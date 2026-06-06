import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { useQuickNotes } from '../context/QuickNotesContext';

export default function QuickNotes() {
  const { notes, addNote, editNote, deleteNote } = useQuickNotes();
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addNote(input.trim());
    setInput('');
  };

  const handleSaveEdit = () => {
    if (editingId && editingText.trim()) {
      editNote(editingId, editingText.trim());
    }
    setEditingId(null);
    setEditingText('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">📝 Quick Notes</h1>

      <form onSubmit={handleAdd} className="flex gap-3 mb-6">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a note and press Enter..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
        />
        <button type="submit" className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
          Add
        </button>
      </form>

      {notes.length > 0 ? (
        <div className="space-y-2">
          {notes.map(note => (
            <div key={note.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              {editingId === note.id ? (
                <div className="flex gap-2">
                  <input
                    autoFocus
                    value={editingText}
                    onChange={e => setEditingText(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleSaveEdit(); if (e.key === 'Escape') { setEditingId(null); } }}
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button onClick={handleSaveEdit} className="text-emerald-500 hover:text-emerald-600 p-1.5"><Check size={16} /></button>
                  <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-600 p-1.5"><X size={16} /></button>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <p className="flex-1 text-sm text-gray-800 leading-relaxed">{note.text}</p>
                  <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => { setEditingId(note.id); setEditingText(note.text); }} className="text-primary hover:text-primary-dark p-1"><Pencil size={14} /></button>
                    <button onClick={() => { if (confirm('Delete this note?')) deleteNote(note.id); }} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <p className="text-5xl mb-3">📝</p>
          <p className="font-semibold text-gray-900 mb-1">No notes yet</p>
          <p className="text-sm text-gray-400">Jot down your first thought above</p>
        </div>
      )}
    </div>
  );
}
