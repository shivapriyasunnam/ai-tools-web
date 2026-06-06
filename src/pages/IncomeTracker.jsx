import { useState, useContext } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { IncomeContext } from '../context/IncomeContext';

function IncomeForm({ onSubmit, onCancel, initialValues = {}, isEdit }) {
  const [description, setDescription] = useState(initialValues.description || '');
  const [amount, setAmount] = useState(initialValues.amount?.toString() || '');
  const [notes, setNotes] = useState(initialValues.notes || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    onSubmit({
      ...initialValues,
      description: description.trim(),
      amount: parsedAmount,
      notes,
      date: new Date().toISOString(),
    });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit Income' : 'Add Income'}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <input value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g. Salary, Freelance" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($) *</label>
          <input type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any additional notes..." rows={2} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-accent text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-colors">
            {isEdit ? 'Save Changes' : 'Add Income'}
          </button>
          <button type="button" onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default function IncomeTracker() {
  const { incomes, addIncome, updateIncome, deleteIncome, getTotalIncome } = useContext(IncomeContext);
  const [mode, setMode] = useState('view');
  const [editIncome, setEditIncome] = useState(null);
  const [filter, setFilter] = useState('');

  const total = getTotalIncome();
  const filtered = filter
    ? incomes.filter(i => i.description.toLowerCase().includes(filter.toLowerCase()))
    : incomes;

  const handleAdd = (income) => { addIncome(income); setMode('view'); };
  const handleUpdate = (income) => { updateIncome(income.id, income); setEditIncome(null); setMode('view'); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">💵 Income Tracker</h1>

      {mode === 'add' && <IncomeForm onSubmit={handleAdd} onCancel={() => setMode('view')} />}
      {mode === 'edit' && editIncome && <IncomeForm onSubmit={handleUpdate} onCancel={() => { setEditIncome(null); setMode('view'); }} initialValues={editIncome} isEdit />}

      {mode === 'view' && (
        <>
          <div className="bg-accent rounded-2xl p-6 text-white text-center mb-6 shadow">
            <p className="text-sm text-emerald-100 mb-1">Total Income</p>
            <p className="text-4xl font-bold">${total.toFixed(2)}</p>
          </div>

          <button onClick={() => setMode('add')} className="w-full bg-accent text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-colors mb-6">
            ➕ Add Income
          </button>

          <input
            placeholder="Search income..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="w-full bg-gray-100 border-0 rounded-xl px-4 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />

          {filtered.length > 0 ? (
            <div className="space-y-2">
              {filtered.map(inc => (
                <div key={inc.id} className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{inc.description}</p>
                    <p className="text-xs text-gray-400">{inc.date ? new Date(inc.date).toLocaleDateString() : ''}</p>
                    {inc.notes && <p className="text-xs text-gray-500 mt-0.5 truncate">{inc.notes}</p>}
                  </div>
                  <p className="font-bold text-emerald-600 text-sm">${Number(inc.amount).toFixed(2)}</p>
                  <button onClick={() => { setEditIncome(inc); setMode('edit'); }} className="text-primary hover:text-primary-dark p-1"><Pencil size={15} /></button>
                  <button onClick={() => { if (confirm('Delete this income entry?')) deleteIncome(inc.id); }} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-5xl mb-3">💵</p>
              <p className="font-semibold text-gray-900 mb-1">No income records</p>
              <p className="text-sm text-gray-400">Add your first income entry to get started</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
