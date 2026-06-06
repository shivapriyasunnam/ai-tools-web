import { useState, useContext } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';

const CATEGORIES = ['Food', 'Transport', 'Housing', 'Healthcare', 'Entertainment', 'Shopping', 'Education', 'Utilities', 'Travel', 'Personal Care', 'Subscriptions', 'Dining', 'Groceries', 'Fitness', 'Other'];

function ExpenseForm({ onSubmit, onCancel, initialValues = {}, isEdit }) {
  const [description, setDescription] = useState(initialValues.description || '');
  const [amount, setAmount] = useState(initialValues.amount?.toString() || '');
  const [category, setCategory] = useState(initialValues.category || 'Other');
  const [date, setDate] = useState(initialValues.date ? new Date(initialValues.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    onSubmit({ ...initialValues, description: description.trim(), amount: parsedAmount, category, date: new Date(date).toISOString() });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit Expense' : 'Add Expense'}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <input value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g. Coffee, Groceries" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($) *</label>
            <input type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white">
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
            {isEdit ? 'Save Changes' : 'Add Expense'}
          </button>
          <button type="button" onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function CSVUpload({ onImport, onCancel }) {
  const [csvText, setCsvText] = useState('');
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCsvText(ev.target.result);
    reader.readAsText(file);
  };

  const parseCSV = (text) => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/"/g, ''));
    return lines.slice(1).map((line, i) => {
      const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
      const row = Object.fromEntries(headers.map((h, j) => [h, values[j] || '']));
      return {
        id: `csv-${Date.now()}-${i}`,
        description: row.description || row.name || row.title || 'Unknown',
        amount: parseFloat(row.amount || row.cost || 0),
        category: row.category || 'Other',
        date: row.date ? new Date(row.date).toISOString() : new Date().toISOString(),
      };
    }).filter(r => r.amount > 0);
  };

  const handleImport = () => {
    const parsed = parseCSV(csvText);
    if (parsed.length === 0) { alert('No valid expenses found in CSV'); return; }
    onImport(parsed);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">Import CSV</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <p className="text-sm text-gray-500 mb-4">CSV should have columns: description, amount, category, date</p>
      <input type="file" accept=".csv" onChange={handleFile} className="block w-full text-sm text-gray-500 mb-4 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer" />
      {csvText && (
        <textarea value={csvText} onChange={e => setCsvText(e.target.value)} rows={6} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-xs font-mono mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30" />
      )}
      <div className="flex gap-3">
        <button onClick={handleImport} disabled={!csvText} className="flex-1 bg-accent text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-colors disabled:opacity-40">
          Import Expenses
        </button>
        <button onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function ExpenseTracker() {
  const { expenses, addExpense, addMultipleExpenses, updateExpense, deleteExpense, getTotal, getTotalByCategory } = useContext(ExpenseContext);
  const [mode, setMode] = useState('view');
  const [editExpense, setEditExpense] = useState(null);
  const [filter, setFilter] = useState('');

  const total = getTotal();
  const categoryTotals = getTotalByCategory();
  const filteredExpenses = filter
    ? expenses.filter(e => e.description.toLowerCase().includes(filter.toLowerCase()) || e.category.toLowerCase().includes(filter.toLowerCase()))
    : expenses;

  const handleAdd = (expense) => { addExpense(expense); setMode('view'); };
  const handleUpdate = (expense) => { updateExpense(expense.id, expense); setEditExpense(null); setMode('view'); };
  const handleImport = (parsed) => { addMultipleExpenses(parsed); setMode('view'); alert(`Imported ${parsed.length} expenses!`); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">💰 Expense Tracker</h1>

      {mode === 'add' && <ExpenseForm onSubmit={handleAdd} onCancel={() => setMode('view')} />}
      {mode === 'edit' && editExpense && <ExpenseForm onSubmit={handleUpdate} onCancel={() => { setEditExpense(null); setMode('view'); }} initialValues={editExpense} isEdit />}
      {mode === 'csv' && <CSVUpload onImport={handleImport} onCancel={() => setMode('view')} />}

      {mode === 'view' && (
        <>
          {/* Summary */}
          <div className="bg-primary rounded-2xl p-6 text-white text-center mb-6 shadow">
            <p className="text-sm text-indigo-200 mb-1">Total Spent</p>
            <p className="text-4xl font-bold">${total.toFixed(2)}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mb-6">
            <button onClick={() => setMode('add')} className="flex-1 bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
              ➕ Add Manual
            </button>
            <button onClick={() => setMode('csv')} className="flex-1 bg-accent text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-colors">
              📁 Upload CSV
            </button>
          </div>

          {/* Category Summary */}
          {Object.keys(categoryTotals).length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
              <p className="font-semibold text-gray-900 mb-3">📊 By Category</p>
              {Object.entries(categoryTotals).map(([cat, amt]) => (
                <div key={cat} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-700">{cat}</span>
                  <span className="text-sm font-semibold text-primary">${amt.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Search */}
          <input
            placeholder="Search by description or category..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="w-full bg-gray-100 border-0 rounded-xl px-4 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />

          {/* List */}
          {filteredExpenses.length > 0 ? (
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">📝 Expenses ({filteredExpenses.length})</p>
              <div className="space-y-2">
                {filteredExpenses.map(exp => (
                  <div key={exp.id} className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">{exp.description}</p>
                      <p className="text-xs text-gray-400">{exp.category} • {new Date(exp.date).toLocaleDateString()}</p>
                    </div>
                    <p className="font-bold text-red-500 text-sm">${Number(exp.amount).toFixed(2)}</p>
                    <button onClick={() => { setEditExpense(exp); setMode('edit'); }} className="text-primary hover:text-primary-dark p-1"><Pencil size={15} /></button>
                    <button onClick={() => { if (confirm('Delete this expense?')) deleteExpense(exp.id); }} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-5xl mb-3">💸</p>
              <p className="font-semibold text-gray-900 mb-1">No expenses found</p>
              <p className="text-sm text-gray-400">Try a different search or add a new expense</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
