import { NavLink } from 'react-router-dom';
import {
  Home, Grid, Clock, User, Wallet, TrendingUp, PieChart,
  Timer, FileText, CheckSquare, Bell, Calculator, Calendar,
  ChevronLeft, ChevronRight, X,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/hub', label: 'Hub', icon: Grid },
  { to: '/recent-activity', label: 'Activity', icon: Clock },
  { to: '/profile', label: 'Profile', icon: User },
];

const toolItems = [
  { to: '/expense-tracker', label: 'Expense Tracker', icon: Wallet, color: '#FF6B6B' },
  { to: '/income-tracker', label: 'Income Tracker', icon: TrendingUp, color: '#10B981' },
  { to: '/budget-planner', label: 'Budget Planner', icon: PieChart, color: '#4ECDC4' },
  { to: '/pomodoro-timer', label: 'Pomodoro Timer', icon: Timer, color: '#E91E63' },
  { to: '/quick-notes', label: 'Quick Notes', icon: FileText, color: '#5B7FFF' },
  { to: '/todo-list', label: 'To-Do List', icon: CheckSquare, color: '#8B5CF6' },
  { to: '/meetings-scheduler', label: 'Meetings', icon: Calendar, color: '#6366F1' },
  { to: '/reminders', label: 'Reminders', icon: Bell, color: '#F59E0B' },
  { to: '/calculator', label: 'Calculator', icon: Calculator, color: '#10B981' },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-50 flex flex-col
          transition-all duration-300 ease-in-out
          ${collapsed ? 'w-16' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-gray-100">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="font-bold text-gray-900 text-lg">AI Tools</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
          )}
          <button
            onClick={onToggle}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg hover:bg-gray-100 text-gray-500"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button onClick={onMobileClose} className="lg:hidden text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="mb-2">
            {!collapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase px-3 mb-2 tracking-wider">Main</p>
            )}
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }
                  ${collapsed ? 'justify-center' : ''}`
                }
                title={collapsed ? label : undefined}
              >
                <Icon size={20} />
                {!collapsed && <span>{label}</span>}
              </NavLink>
            ))}
          </div>

          <div className="mt-4">
            {!collapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase px-3 mb-2 tracking-wider">Tools</p>
            )}
            {collapsed && <div className="border-t border-gray-100 mx-2 mb-3" />}
            {toolItems.map(({ to, label, icon: Icon, color }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }
                  ${collapsed ? 'justify-center' : ''}`
                }
                title={collapsed ? label : undefined}
              >
                <Icon size={18} style={{ color }} />
                {!collapsed && <span>{label}</span>}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
}
