import { useContext } from 'react';
import { PomodoroContext } from '../context/PomodoroContext';

export default function usePomodoroStats() {
  const { sessions } = useContext(PomodoroContext);
  const completed = sessions.filter(s => s.completed);
  const totalSessions = completed.length;

  const totalMs = completed.reduce((sum, s) => {
    if (s.start && s.end) {
      return sum + (new Date(s.end) - new Date(s.start));
    }
    return sum;
  }, 0);

  const totalMinutes = Math.floor(totalMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const totalFocusedHours = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return { totalSessions, totalFocusedHours };
}
