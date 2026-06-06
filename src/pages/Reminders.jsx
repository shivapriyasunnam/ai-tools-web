import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { useReminders } from '../context/RemindersContext';

function ReminderForm({ onSubmit, onCancel, initialValues = {}, isEdit }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [dueDate, setDueDate] = useState(initialValues.dueDate ? new Date(initialValues.dueDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
  const [dueTime, setDueTime] = useState(initialValues.dueTime || '09:00');
  const [priority, setPriority] = useState(initialValues.priority || 'medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const combined = new Date(`${dueDate}T${dueTime}`);
    onSubmit({
      ...initialValues,
      title: title.trim(),
      description: description.trim(),
      dueDate,
      dueTime,
      dueDateTime: combined.toISOString(),
      priority,
    });
  };

  const PriorityBtn = ({ value, label, color }) => (
    <button type="button" onClick={() => setPriority(value)}
      className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${priority === value ? 'text-white border-transparent' : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'}`}
      style={{ backgroundColor: priority === value ? color : undefined, borderColor: priority === value ? color : undefined }}
    >{label}</button>
  );

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit Reminder' : 'Add Reminder'}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Reminder title" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="More details..." rows={2} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input type="time" value={dueTime} onChange={e => setDueTime(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
          <div className="flex gap-2">
            <PriorityBtn value="low" label="Low" color="#10B981" />
            <PriorityBtn value="medium" label="Medium" color="#F59E0B" />
            <PriorityBtn value="high" label="High" color="#EF4444" />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-amber-500 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-amber-600 transition-colors">
            {isEdit ? 'Save Changes' : 'Add Reminder'}
          </button>
          <button type="button" onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

const PRIORITY_COLORS = { high: '#EF4444', medium: '#F59E0B', low: '#10B981' };
const PRIORITY_ICONS = { high: '🔴', medium: '🟡', low: '🟢' };

export default function Reminders() {
  const { reminders, addReminder, updateReminder, deleteReminder, toggleReminderComplete, getActiveReminders, getCompletedReminders } = useReminders();
  const [mode, setMode] = useState('view');
  const [editReminder, setEditReminder] = useState(null);
  const [showCompleted, setShowCompleted] = useState(false);

  const active = getActiveReminders();
  const completed = getCompletedReminders();

  const handleAdd = (reminder) => { addReminder(reminder); setMode('view'); };
  const handleUpdate = (reminder) => { updateReminder(reminder.id, reminder); setEditReminder(null); setMode('view'); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">⏰ Reminders</h1>

      {mode === 'add' && <ReminderForm onSubmit={handleAdd} onCancel={() => setMode('view')} />}
      {mode === 'edit' && editReminder && <ReminderForm onSubmit={handleUpdate} onCancel={() => { setEditReminder(null); setMode('view'); }} initialValues={editReminder} isEdit />}

      {mode === 'view' && (
        <>
          <button onClick={() => setMode('add')} className="w-full bg-amber-500 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-amber-600 transition-colors mb-6">
            ➕ Add Reminder
          </button>

          {/* Active */}
          <p className="font-semibold text-gray-900 mb-3">Active ({active.length})</p>
          {active.length > 0 ? (
            <div className="space-y-2 mb-6">
              {active.map(r => (
                <div key={r.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleReminderComplete(r.id)} className="mt-0.5 w-5 h-5 rounded border-2 border-amber-500 flex items-center justify-center flex-shrink-0 hover:bg-amber-50" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-semibold text-gray-900 text-sm">{r.title}</p>
                        <span className="text-sm">{PRIORITY_ICONS[r.priority]}</span>
                      </div>
                      {r.description && <p className="text-xs text-gray-500 mb-1">{r.description}</p>}
                      <p className="text-xs text-amber-600 font-medium">
                        📅 {r.dueDate} {r.dueTime && `at ${r.dueTime}`}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditReminder(r); setMode('edit'); }} className="text-primary hover:text-primary-dark p-1"><Pencil size={14} /></button>
                      <button onClick={() => { if (confirm('Delete this reminder?')) deleteReminder(r.id); }} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 mb-6">
              <p className="text-4xl mb-2">⏰</p>
              <p className="font-semibold text-gray-900 mb-1">No active reminders</p>
              <p className="text-sm text-gray-400">Add a reminder to stay on track</p>
            </div>
          )}

          {/* Completed */}
          {completed.length > 0 && (
            <>
              <button onClick={() => setShowCompleted(!showCompleted)} className="text-sm font-semibold text-gray-500 hover:text-gray-700 mb-3">
                {showCompleted ? '▼' : '▶'} Completed ({completed.length})
              </button>
              {showCompleted && (
                <div className="space-y-2">
                  {completed.map(r => (
                    <div key={r.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex items-center gap-3">
                      <button onClick={() => toggleReminderComplete(r.id)} className="w-5 h-5 rounded border-2 border-gray-400 bg-gray-400 flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-white" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-400 line-through">{r.title}</p>
                      </div>
                      <button onClick={() => { if (confirm('Delete?')) deleteReminder(r.id); }} className="text-red-300 hover:text-red-500 p-1"><Trash2 size={13} /></button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
