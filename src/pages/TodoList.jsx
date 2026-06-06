import { useState, useContext } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { TodoContext } from '../context/TodoContext';

function TodoForm({ onSubmit, onCancel, initialValues = {}, isEdit }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [description, setDescription] = useState(initialValues.description || '');
  const [priority, setPriority] = useState(initialValues.priority || 'medium');
  const [category, setCategory] = useState(initialValues.category || 'general');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ ...initialValues, title: title.trim(), description: description.trim(), priority, category });
  };

  const PriorityButton = ({ value, label, color }) => (
    <button type="button" onClick={() => setPriority(value)}
      className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${priority === value ? 'text-white border-transparent' : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'}`}
      style={{ backgroundColor: priority === value ? color : undefined, borderColor: priority === value ? color : undefined }}
    >{label}</button>
  );

  const CategoryButton = ({ value, label }) => (
    <button type="button" onClick={() => setCategory(value)}
      className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${category === value ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'}`}
    >{label}</button>
  );

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit Task' : 'Add New Task'}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Task title *</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Additional details..." rows={2} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
          <div className="flex gap-2">
            <PriorityButton value="low" label="Low" color="#10B981" />
            <PriorityButton value="medium" label="Medium" color="#6366F1" />
            <PriorityButton value="high" label="High" color="#EF4444" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
          <div className="flex gap-2">
            <CategoryButton value="general" label="General" />
            <CategoryButton value="work" label="Work" />
            <CategoryButton value="personal" label="Personal" />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
            {isEdit ? 'Save Changes' : 'Add Task'}
          </button>
          <button type="button" onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

const PRIORITY_ICONS = { high: '🔴', medium: '🟡', low: '🟢' };

export default function TodoList() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleComplete, clearCompleted, getCompletedCount, getPendingCount } = useContext(TodoContext);
  const [mode, setMode] = useState('view');
  const [editTodo, setEditTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const completedCount = getCompletedCount();
  const pendingCount = getPendingCount();

  const filtered = todos
    .filter(t => filter === 'all' ? true : filter === 'pending' ? !t.completed : t.completed)
    .filter(t => !search || t.title.toLowerCase().includes(search.toLowerCase()) || (t.description && t.description.toLowerCase().includes(search.toLowerCase())));

  const handleAdd = (todo) => { addTodo(todo); setMode('view'); };
  const handleUpdate = (todo) => { updateTodo(todo.id, todo); setEditTodo(null); setMode('view'); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">✅ To-Do List</h1>

      {mode === 'add' && <TodoForm onSubmit={handleAdd} onCancel={() => setMode('view')} />}
      {mode === 'edit' && editTodo && <TodoForm onSubmit={handleUpdate} onCancel={() => { setEditTodo(null); setMode('view'); }} initialValues={editTodo} isEdit />}

      {mode === 'view' && (
        <>
          {/* Summary */}
          <div className="bg-primary rounded-2xl p-5 text-white text-center mb-6">
            <p className="text-sm text-indigo-200 mb-3">Tasks Overview</p>
            <div className="flex items-center justify-center gap-8">
              <div><p className="text-4xl font-bold">{pendingCount}</p><p className="text-xs text-indigo-200 mt-1">Pending</p></div>
              <div className="w-px h-10 bg-white/20" />
              <div><p className="text-4xl font-bold">{completedCount}</p><p className="text-xs text-indigo-200 mt-1">Completed</p></div>
            </div>
          </div>

          <button onClick={() => setMode('add')} className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors mb-4">
            ➕ Add New Task
          </button>

          {/* Filters */}
          <div className="flex gap-2 mb-4">
            {[
              { key: 'all', label: `All (${todos.length})` },
              { key: 'pending', label: `Pending (${pendingCount})` },
              { key: 'completed', label: `Done (${completedCount})` },
            ].map(({ key, label }) => (
              <button key={key} onClick={() => setFilter(key)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${filter === key ? 'bg-primary text-white border-primary' : 'text-gray-600 border-gray-200 bg-white hover:bg-gray-50'}`}
              >{label}</button>
            ))}
          </div>

          {/* Search */}
          <input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-100 border-0 rounded-xl px-4 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />

          {/* List */}
          {filtered.length > 0 ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-900">📝 Tasks ({filtered.length})</p>
                {completedCount > 0 && (
                  <button onClick={() => { if (confirm(`Clear ${completedCount} completed tasks?`)) clearCompleted(); }} className="text-xs text-red-500 hover:underline font-semibold">
                    Clear Completed
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {filtered.map(todo => (
                  <div key={todo.id} className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm border border-gray-100">
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 flex items-center justify-center border-2 transition-all ${todo.completed ? 'bg-primary border-primary' : 'border-primary'}`}
                    >
                      {todo.completed && <span className="text-white text-xs font-bold">✓</span>}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-semibold ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>{todo.title}</p>
                        <span className="text-sm flex-shrink-0">{PRIORITY_ICONS[todo.priority] || '⚪'}</span>
                      </div>
                      {todo.description && (
                        <p className={`text-xs mt-0.5 ${todo.completed ? 'text-gray-300' : 'text-gray-500'}`}>{todo.description}</p>
                      )}
                      <span className="inline-block mt-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded font-semibold capitalize">{todo.category}</span>
                    </div>
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <button onClick={() => { setEditTodo(todo); setMode('edit'); }} className="text-primary hover:text-primary-dark p-0.5"><Pencil size={13} /></button>
                      <button onClick={() => { if (confirm('Delete this task?')) deleteTodo(todo.id); }} className="text-red-400 hover:text-red-600 p-0.5"><Trash2 size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <p className="text-5xl mb-3">📋</p>
              <p className="font-semibold text-gray-900 mb-1">
                {search ? 'No tasks found' : filter === 'completed' ? 'No completed tasks' : 'No tasks yet'}
              </p>
              <p className="text-sm text-gray-400">
                {search ? 'Try a different search' : 'Add your first task to get started'}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
