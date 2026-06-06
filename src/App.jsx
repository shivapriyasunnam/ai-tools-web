import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { ExpenseProvider } from './context/ExpenseContext';
import { IncomeProvider } from './context/IncomeContext';
import { BudgetProvider } from './context/BudgetContext';
import { TodoProvider } from './context/TodoContext';
import { QuickNotesProvider } from './context/QuickNotesContext';
import { RemindersProvider } from './context/RemindersContext';
import { PomodoroProvider } from './context/PomodoroContext';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Hub from './pages/Hub';
import ExpenseTracker from './pages/ExpenseTracker';
import IncomeTracker from './pages/IncomeTracker';
import BudgetPlanner from './pages/BudgetPlanner';
import PomodoroTimer from './pages/PomodoroTimer';
import QuickNotes from './pages/QuickNotes';
import TodoList from './pages/TodoList';
import MeetingsScheduler from './pages/MeetingsScheduler';
import Reminders from './pages/Reminders';
import Calculator from './pages/Calculator';
import RecentActivity from './pages/RecentActivity';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <ExpenseProvider>
          <IncomeProvider>
            <BudgetProvider>
              <TodoProvider>
                <QuickNotesProvider>
                  <RemindersProvider>
                    <PomodoroProvider>
                      <Routes>
                        <Route element={<Layout />}>
                          <Route path="/" element={<Home />} />
                          <Route path="/hub" element={<Hub />} />
                          <Route path="/expense-tracker" element={<ExpenseTracker />} />
                          <Route path="/income-tracker" element={<IncomeTracker />} />
                          <Route path="/budget-planner" element={<BudgetPlanner />} />
                          <Route path="/pomodoro-timer" element={<PomodoroTimer />} />
                          <Route path="/quick-notes" element={<QuickNotes />} />
                          <Route path="/todo-list" element={<TodoList />} />
                          <Route path="/meetings-scheduler" element={<MeetingsScheduler />} />
                          <Route path="/reminders" element={<Reminders />} />
                          <Route path="/calculator" element={<Calculator />} />
                          <Route path="/recent-activity" element={<RecentActivity />} />
                          <Route path="/profile" element={<Profile />} />
                        </Route>
                      </Routes>
                    </PomodoroProvider>
                  </RemindersProvider>
                </QuickNotesProvider>
              </TodoProvider>
            </BudgetProvider>
          </IncomeProvider>
        </ExpenseProvider>
      </UserProvider>
    </BrowserRouter>
  );
}
