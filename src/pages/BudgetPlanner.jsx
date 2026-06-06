import { useState, useContext } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { BudgetContext } from '../context/BudgetContext';
import { ExpenseContext } from '../context/ExpenseContext';

const COLOR_OPTIONS = ['#6366F1', '#8B5CF6', '#EC4899', '#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#14B8A6'];

function BudgetForm({ onSubmit, onCancel, initialValues = {}, isEdit }) {
  const [category, setCategory] = useState(initialValues.category || '');
  const [limit, setLimit] = useState(initialValues.limit?.toString() || '');
  const [period, setPeriod] = useState(initialValues.period || 'monthly');
  const [color, setColor] = useState(initialValues.color || '#6366F1');
  const { availableCategories } = useContext(BudgetContext);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = availableCategories.filter(c =>
    c.toLowerCase().includes(category.toLowerCase()) && c.toLowerCase() !== category.toLowerCase()
  ).slice(0, 6);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category.trim() || !limit) return;
    const parsedLimit = parseFloat(limit);
    if (isNaN(parsedLimit) || parsedLimit <= 0) return;
    onSubmit({ ...initialValues, category: category.trim(), limit: parsedLimit, period, color });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit Budget' : 'Add Budget'}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
          <input
            value={category}
            onChange={e => { setCategory(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            placeholder="e.g. Food, Transport"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            required
          />
          {showSuggestions && filtered.length > 0 && (
            <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-xl shadow-lg mt-1">
              {filtered.map(c => (
                <button key={c} type="button" onMouseDown={() => { setCategory(c); setShowSuggestions(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl">
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Budget Limit ($) *</label>
            <input type="number" min="0" step="0.01" value={limit} onChange={e => setLimit(e.target.value)} placeholder="0.00" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
            <select value={period} onChange={e => setPeriod(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white">
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
          <div className="flex gap-2 flex-wrap">
            {COLOR_OPTIONS.map(c => (
              <button key={c} type="button" onClick={() => setColor(c)}
                className="w-7 h-7 rounded-full border-2 transition-all"
                style={{ backgroundColor: c, borderColor: color === c ? '#111827' : 'transparent' }}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
            {isEdit ? 'Save Changes' : 'Add Budget'}
          </button>
          <button type="button" onClick={onCancel} className="px-6 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default function BudgetPlanner() {
  const { budgets, addBudget, updateBudget, deleteBudget, getTotalBudget, getTotalSpent, getTotalRemaining, getBudgetStatus } = useContext(BudgetContext);
  const { expenses } = useContext(ExpenseContext);
  const [mode, setMode] = useState('view');
  const [editBudget, setEditBudget] = useState(null);

  const totalBudget = getTotalBudget();
  const totalSpent = getTotalSpent(expenses);
  const totalRemaining = getTotalRemaining(expenses);
  const budgetStatus = getBudgetStatus(expenses);
  const utilization = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const handleAdd = (budget) => { addBudget(budget); setMode('view'); };
  const handleUpdate = (budget) => { updateBudget(budget.id, budget); setEditBudget(null); setMode('view'); };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">📊 Budget Planner</h1>

      {mode === 'add' && <BudgetForm onSubmit={handleAdd} onCancel={() => setMode('view')} />}
      {mode === 'edit' && editBudget && <BudgetForm onSubmit={handleUpdate} onCancel={() => { setEditBudget(null); setMode('view'); }} initialValues={editBudget} isEdit />}

      {mode === 'view' && (
        <>
          {/* Summary */}
          {totalBudget > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold text-gray-900">Overall Budget</p>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  utilization >= 100 ? 'bg-red-100 text-red-800' : utilization >= 80 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {utilization >= 100 ? 'Over Budget' : utilization >= 80 ? 'Warning' : 'On Track'}
                </span>
              </div>
              <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div className="h-full rounded-full transition-all" style={{
                  width: `${Math.min(utilization, 100)}%`,
                  backgroundColor: utilization >= 100 ? '#EF4444' : utilization >= 80 ? '#F59E0B' : '#10B981',
                }} />
              </div>
              <p className="text-xs text-center text-gray-500 mb-5">{utilization.toFixed(0)}% used</p>
              <div className="flex justify-between">
                {[
                  { label: 'Total Budget', value: `$${totalBudget.toFixed(2)}`, color: 'text-gray-900' },
                  { label: 'Spent', value: `$${totalSpent.toFixed(2)}`, color: 'text-red-500' },
                  { label: 'Remaining', value: `$${totalRemaining.toFixed(2)}`, color: totalRemaining < 0 ? 'text-red-500' : 'text-emerald-600' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="text-center">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className={`text-lg font-bold ${color}`}>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button onClick={() => setMode('add')} className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors mb-6">
            ➕ Add New Budget
          </button>

          {budgetStatus.length > 0 ? (
            <div className="space-y-3">
              {budgetStatus.map(b => (
                <div key={b.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} />
                      <p className="font-semibold text-gray-900">{b.category}</p>
                      <span className="text-xs text-gray-400 capitalize">({b.period})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        b.status === 'exceeded' ? 'bg-red-100 text-red-700' : b.status === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>{b.percentage.toFixed(0)}%</span>
                      <button onClick={() => { setEditBudget(b); setMode('edit'); }} className="text-primary hover:text-primary-dark p-1"><Pencil size={14} /></button>
                      <button onClick={() => { if (confirm('Delete this budget?')) deleteBudget(b.id); }} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                    <div className="h-full rounded-full transition-all" style={{
                      width: `${Math.min(b.percentage, 100)}%`,
                      backgroundColor: b.status === 'exceeded' ? '#EF4444' : b.status === 'warning' ? '#F59E0B' : b.color,
                    }} />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Spent: <strong className="text-gray-900">${b.spent.toFixed(2)}</strong></span>
                    <span>Limit: <strong className="text-gray-900">${b.limit.toFixed(2)}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-5xl mb-3">📊</p>
              <p className="font-semibold text-gray-900 mb-1">No budgets yet</p>
              <p className="text-sm text-gray-400">Add your first budget to start tracking spending</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
