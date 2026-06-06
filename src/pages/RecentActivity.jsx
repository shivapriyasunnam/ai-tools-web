import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, TrendingUp, CheckSquare, Timer, PieChart, BarChart2, Plus, Clock } from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';
import { IncomeContext } from '../context/IncomeContext';
import { TodoContext } from '../context/TodoContext';
import { BudgetContext } from '../context/BudgetContext';
import { useQuickNotes } from '../context/QuickNotesContext';
import { PomodoroContext } from '../context/PomodoroContext';

function formatDate(date) {
  const now = new Date();
  const d = new Date(date);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const activityDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (activityDate.getTime() === today.getTime()) {
    return `Today, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  } else if (activityDate.getTime() === yesterday.getTime()) {
    return `Yesterday, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  }
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function RecentActivity() {
  const navigate = useNavigate();
  const { expenses } = useContext(ExpenseContext);
  const { incomes } = useContext(IncomeContext);
  const { todos } = useContext(TodoContext);
  const { budgets } = useContext(BudgetContext);
  const { notes } = useQuickNotes();
  const { sessions } = useContext(PomodoroContext);

  const allActivities = [
    ...expenses.map(exp => ({
      id: `exp-${exp.id}`, type: 'expense',
      title: exp.description, subtitle: exp.category,
      amount: -exp.amount, date: new Date(exp.date),
      icon: Wallet, iconColor: '#EF4444', iconBg: '#FEE2E2',
      route: '/expense-tracker',
    })),
    ...incomes.map(inc => ({
      id: `inc-${inc.id}`, type: 'income',
      title: inc.description || 'Income', subtitle: inc.category || 'Income',
      amount: inc.amount, date: new Date(inc.date),
      icon: TrendingUp, iconColor: '#10B981', iconBg: '#D1FAE5',
      route: '/income-tracker',
    })),
    ...todos.flatMap(todo => {
      const a = [];
      if (todo.createdAt) a.push({
        id: `todo-added-${todo.id}`, type: 'todo-added',
        title: todo.title || '(No Title)', subtitle: 'Task added',
        amount: null, date: new Date(todo.createdAt),
        icon: Plus, iconColor: '#3B82F6', iconBg: '#DBEAFE',
        route: '/todo-list',
      });
      if (todo.completed && todo.completedAt) a.push({
        id: `todo-completed-${todo.id}`, type: 'todo-completed',
        title: todo.title || '(No Title)', subtitle: 'Task completed',
        amount: null, date: new Date(todo.completedAt),
        icon: CheckSquare, iconColor: '#8B5CF6', iconBg: '#EDE9FE',
        route: '/todo-list',
      });
      return a;
    }),
    ...budgets.map(b => ({
      id: `budget-${b.id}`, type: 'budget',
      title: `Budgeted: ${b.category}`, subtitle: `Limit $${b.limit} (${b.period})`,
      amount: null, date: b.createdAt ? new Date(b.createdAt) : new Date(),
      icon: PieChart, iconColor: '#4ECDC4', iconBg: '#E0FCF9',
      route: '/budget-planner',
    })),
    ...(Array.isArray(sessions) ? sessions.filter(s => s.completed).map(s => ({
      id: `pomodoro-${s.id}`, type: 'pomodoro',
      title: 'Pomodoro Session',
      subtitle: s.type === 'shortBreak' ? 'Short Break' : s.type === 'longBreak' ? 'Long Break' : 'Work Session',
      amount: null, date: s.end ? new Date(s.end) : new Date(),
      icon: Timer, iconColor: '#E91E63', iconBg: '#FCE7F3',
      route: '/pomodoro-timer',
    })) : []),
    ...notes.map(n => ({
      id: `note-${n.id}`, type: 'quick-note',
      title: n.text, subtitle: 'Quick Note added',
      amount: null, date: new Date(Number(n.id)),
      icon: BarChart2, iconColor: '#6366F1', iconBg: '#E0E7FF',
      route: '/quick-notes',
    })),
  ].sort((a, b) => b.date - a.date);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Activity Feed</h1>

      {allActivities.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <Clock size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="font-semibold text-gray-900 mb-1">No activity yet</p>
          <p className="text-sm text-gray-400">Your activities will appear here as you use the tools</p>
        </div>
      ) : (
        <div className="space-y-2">
          {allActivities.map(activity => {
            const Icon = activity.icon;
            return (
              <button
                key={activity.id}
                onClick={() => navigate(activity.route)}
                className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left"
              >
                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: activity.iconBg }}>
                  <Icon size={22} style={{ color: activity.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{activity.title}</p>
                  <p className="text-xs text-gray-400">{activity.subtitle} • {formatDate(activity.date)}</p>
                </div>
                {activity.amount !== null && (
                  <span className={`font-bold text-sm flex-shrink-0 ${activity.amount < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {activity.amount < 0 ? '-' : '+'}${Math.abs(activity.amount).toFixed(2)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
