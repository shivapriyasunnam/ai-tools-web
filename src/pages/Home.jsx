import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Wallet, TrendingUp, CheckSquare, Bell, Timer, Calendar,
  Clock, Plus, BarChart2, PieChart, Home as HomeIcon,
} from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';
import { IncomeContext } from '../context/IncomeContext';
import { TodoContext } from '../context/TodoContext';
import { BudgetContext } from '../context/BudgetContext';
import { useQuickNotes } from '../context/QuickNotesContext';
import { useReminders } from '../context/RemindersContext';
import { useUser } from '../context/UserContext';
import { PomodoroContext } from '../context/PomodoroContext';
import usePomodoroStats from '../hooks/usePomodoroStats';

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
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
}

export default function Home() {
  const navigate = useNavigate();
  const { expenses, getTotal } = useContext(ExpenseContext);
  const { incomes, getTotalIncome } = useContext(IncomeContext);
  const { todos, getTotalTodos, getCompletedCount, getPendingCount } = useContext(TodoContext);
  const { budgets, getTotalBudget, getTotalSpent, getTotalRemaining, getBudgetStatus } = useContext(BudgetContext);
  const { notes } = useQuickNotes();
  const { userName } = useUser();
  const { sessions } = useContext(PomodoroContext);
  const { getActiveReminders } = useReminders();
  const { totalSessions, totalFocusedHours } = usePomodoroStats();

  const total = getTotal();
  const income = getTotalIncome();
  const totalTodos = getTotalTodos();
  const completedTodos = getCompletedCount();
  const pendingTodos = getPendingCount();
  const activeReminders = getActiveReminders();
  const totalReminders = activeReminders.length;

  const totalBudget = getTotalBudget();
  const totalBudgetSpent = getTotalSpent(expenses);
  const totalBudgetRemaining = getTotalRemaining(expenses);
  const budgetStatus = getBudgetStatus(expenses);
  const budgetUtilization = totalBudget > 0 ? (totalBudgetSpent / totalBudget) * 100 : 0;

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
      title: inc.description || inc.source || 'Income', subtitle: inc.category || 'Income',
      amount: inc.amount, date: new Date(inc.date),
      icon: TrendingUp, iconColor: '#10B981', iconBg: '#D1FAE5',
      route: '/income-tracker',
    })),
    ...todos.flatMap(todo => {
      const activities = [];
      if (todo.createdAt) activities.push({
        id: `todo-added-${todo.id}`, type: 'todo-added',
        title: todo.title || '(No Title)', subtitle: 'Task added',
        amount: null, date: new Date(todo.createdAt),
        icon: Plus, iconColor: '#3B82F6', iconBg: '#DBEAFE',
        route: '/todo-list',
      });
      if (todo.completed && todo.completedAt) activities.push({
        id: `todo-completed-${todo.id}`, type: 'todo-completed',
        title: todo.title || '(No Title)', subtitle: 'Task completed',
        amount: null, date: new Date(todo.completedAt),
        icon: CheckSquare, iconColor: '#8B5CF6', iconBg: '#EDE9FE',
        route: '/todo-list',
      });
      return activities;
    }),
    ...budgets.map(budget => ({
      id: `budget-${budget.id}`, type: 'budget',
      title: `Budgeted: ${budget.category}`, subtitle: `Limit $${budget.limit} (${budget.period})`,
      amount: null, date: budget.createdAt ? new Date(budget.createdAt) : new Date(),
      icon: PieChart, iconColor: '#4ECDC4', iconBg: '#E0FCF9',
      route: '/budget-planner',
    })),
    ...(Array.isArray(sessions) ? sessions.filter(s => s.completed).map(session => ({
      id: `pomodoro-${session.id}`, type: 'pomodoro',
      title: 'Pomodoro Session',
      subtitle: session.type === 'shortBreak' ? 'Short Break' : session.type === 'longBreak' ? 'Long Break' : 'Work Session',
      amount: null, date: session.end ? new Date(session.end) : new Date(),
      icon: Timer, iconColor: '#E91E63', iconBg: '#FCE7F3',
      route: '/pomodoro-timer',
    })) : []),
    ...notes.map(note => ({
      id: `note-${note.id}`, type: 'quick-note',
      title: note.text, subtitle: 'Quick Note added',
      amount: null, date: new Date(Number(note.id)),
      icon: BarChart2, iconColor: '#6366F1', iconBg: '#E0E7FF',
      route: '/quick-notes',
    })),
  ].sort((a, b) => b.date - a.date).slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          {getGreeting()}{userName ? `, ${userName}` : ''}!
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
          >
            <HomeIcon size={18} className="text-white" />
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
          >
            <span className="text-white font-semibold text-sm">
              {userName ? userName.charAt(0).toUpperCase() : 'P'}
            </span>
          </button>
        </div>
      </div>

      {/* Today's Overview */}
      <p className="text-xl font-bold text-gray-900 mb-4">Today's Overview</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard
          to="/meetings-scheduler"
          icon="📅" iconBg="#DBEAFE" badge="Today" badgeBg="#DBEAFE" badgeColor="#1E40AF"
          value={0} label="Meetings Scheduled" subtext="No meetings scheduled"
        />
        <StatCard
          to="/pomodoro-timer"
          icon="⏱️" iconBg="#FCE7F3" badge="Active" badgeBg="#FEF3C7" badgeColor="#92400E"
          value={totalSessions} label="Pomodoro Sessions" subtext={`${totalFocusedHours} focused`}
        />
        <StatCard
          to="/todo-list"
          icon="✅" iconBg="#F3E8FF"
          value={`${completedTodos}/${totalTodos}`} label="Tasks"
          subtext={completedTodos === 0 ? 'No tasks completed' : `${completedTodos} done, ${pendingTodos} pending`}
        />
        <StatCard
          to="/reminders"
          icon="⏰" iconBg="#FEF3C7"
          value={totalReminders} label="Reminders"
          subtext={totalReminders === 0 ? 'No active reminders' : "Don't forget!"}
        />
      </div>

      {/* Financial Overview */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xl font-bold text-gray-900">Financial Overview</p>
        <span className="text-sm text-gray-400">This month</span>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <p className="text-sm text-gray-500 mb-1">Total Balance</p>
        <p className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
          ${(income - total).toFixed(2)}
        </p>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-sm text-gray-500">Income</span>
            <span className="text-base font-semibold text-gray-900">${income.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-sm text-gray-500">Expenses</span>
            <span className="text-base font-semibold text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>

        {totalBudget > 0 && (
          <>
            <div className="border-t border-gray-100 my-5" />
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-gray-900">Budget Analysis</p>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                budgetUtilization >= 100 ? 'bg-red-100 text-red-800'
                : budgetUtilization >= 80 ? 'bg-amber-100 text-amber-800'
                : 'bg-emerald-100 text-emerald-800'
              }`}>
                {budgetUtilization >= 100 ? 'Over Budget' : budgetUtilization >= 80 ? 'Warning' : 'On Track'}
              </span>
            </div>
            <div className="mb-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(budgetUtilization, 100)}%`,
                    backgroundColor: budgetUtilization >= 100 ? '#EF4444' : budgetUtilization >= 80 ? '#F59E0B' : '#10B981',
                  }}
                />
              </div>
              <p className="text-xs text-center text-gray-500">{budgetUtilization.toFixed(0)}% of budget used</p>
            </div>
            <div className="flex justify-between mb-4">
              {[
                { label: 'Budget', value: `$${totalBudget.toFixed(2)}`, color: 'text-gray-900' },
                { label: 'Spent', value: `$${totalBudgetSpent.toFixed(2)}`, color: 'text-red-500' },
                { label: 'Remaining', value: `$${totalBudgetRemaining.toFixed(2)}`, color: totalBudgetRemaining < 0 ? 'text-red-500' : 'text-emerald-600' },
              ].map(({ label, value, color }) => (
                <div key={label} className="text-center">
                  <p className="text-xs text-gray-500 mb-1">{label}</p>
                  <p className={`text-lg font-bold ${color}`}>{value}</p>
                </div>
              ))}
            </div>
            {budgetStatus.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-3">Top Categories</p>
                {budgetStatus.slice(0, 3).map(b => (
                  <div key={b.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} />
                      <span className="text-sm font-medium text-gray-700">{b.category}</span>
                    </div>
                    <span className={`text-sm font-semibold ${
                      b.status === 'exceeded' ? 'text-red-500' : b.status === 'warning' ? 'text-amber-500' : 'text-gray-500'
                    }`}>{b.percentage.toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick Actions */}
      <p className="text-xl font-bold text-gray-900 mb-4">Quick Actions</p>
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { bg: '#FEF3C7', iconBg: '#F59E0B', emoji: '💰', label: 'Add Expense', route: '/expense-tracker' },
          { bg: '#DBEAFE', iconBg: '#3B82F6', emoji: '📊', label: 'Budget Plan', route: '/budget-planner' },
          { bg: '#E0E7FF', iconBg: '#6366F1', emoji: '📅', label: 'Schedule', route: '/meetings-scheduler' },
          { bg: '#FCE7F3', iconBg: '#EC4899', emoji: '⏱️', label: 'Pomodoro', route: '/pomodoro-timer' },
        ].map(({ bg, iconBg, emoji, label, route }) => (
          <button
            key={label}
            onClick={() => navigate(route)}
            className="flex flex-col items-center pt-5 pb-4 px-2 rounded-2xl shadow-sm hover:shadow-md transition-shadow min-h-[120px]"
            style={{ backgroundColor: bg }}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: iconBg }}>
              <span className="text-xl">{emoji}</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xl font-bold text-gray-900">Recent Activity</p>
        <button onClick={() => navigate('/recent-activity')} className="text-sm font-semibold text-primary hover:underline">
          See all
        </button>
      </div>
      <div className="space-y-3">
        {allActivities.length === 0 ? (
          <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
              <Clock size={22} className="text-gray-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">No recent activity</p>
              <p className="text-sm text-gray-400">Your activities will appear here</p>
            </div>
          </div>
        ) : (
          allActivities.map(activity => {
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
          })
        )}
      </div>
    </div>
  );
}

function StatCard({ to, icon, iconBg, badge, badgeBg, badgeColor, value, label, subtext }) {
  const inner = (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-150">
      <div className="flex items-center justify-between mb-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: iconBg }}>
          <span className="text-xl">{icon}</span>
        </div>
        {badge && (
          <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ backgroundColor: badgeBg, color: badgeColor }}>
            {badge}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-gray-900 tracking-tight">{value}</p>
      <p className="text-sm font-medium text-gray-700 mt-0.5">{label}</p>
      <p className="text-xs text-gray-400 mt-0.5">{subtext}</p>
    </div>
  );
  return to ? <Link to={to} className="block">{inner}</Link> : inner;
}
