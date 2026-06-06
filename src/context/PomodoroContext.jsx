import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

export const PomodoroContext = createContext(null);

export function PomodoroProvider({ children }) {
  const [timer, setTimer] = useState({ type: 'work', secondsLeft: 1500 });
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState([]);
  const intervalRef = useRef(null);
  const sessionStartRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('pomodoroSessions');
    if (saved) setSessions(JSON.parse(saved));
  }, []);

  const persist = (data) => localStorage.setItem('pomodoroSessions', JSON.stringify(data));

  const tick = useCallback(() => {
    setTimer(prev => {
      if (prev.secondsLeft <= 1) {
        setIsRunning(false);
        clearInterval(intervalRef.current);
        const session = {
          id: Date.now().toString(),
          type: prev.type,
          start: sessionStartRef.current,
          end: new Date().toISOString(),
          completed: true,
        };
        setSessions(s => {
          const updated = [session, ...s];
          persist(updated);
          return updated;
        });
        return { ...prev, secondsLeft: 0 };
      }
      return { ...prev, secondsLeft: prev.secondsLeft - 1 };
    });
  }, []);

  const startTimer = (type, seconds) => {
    clearInterval(intervalRef.current);
    const newTimer = { type, secondsLeft: seconds };
    setTimer(newTimer);
    setIsRunning(true);
    sessionStartRef.current = new Date().toISOString();
    intervalRef.current = setInterval(tick, 1000);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const resumeTimer = () => {
    setIsRunning(true);
    intervalRef.current = setInterval(tick, 1000);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimer(prev => ({ ...prev, secondsLeft: getDefaultSeconds(prev.type) }));
  };

  const resetSessions = (id) => {
    if (id) {
      const updated = sessions.filter(s => s.id !== id);
      setSessions(updated);
      persist(updated);
    } else {
      setSessions([]);
      persist([]);
    }
  };

  const getDefaultSeconds = (type) => {
    if (type === 'work') return 1500;
    if (type === 'shortBreak') return 300;
    if (type === 'longBreak') return 900;
    return 1500;
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <PomodoroContext.Provider value={{
      timer, isRunning, sessions,
      startTimer, pauseTimer, resumeTimer, resetTimer, resetSessions,
    }}>
      {children}
    </PomodoroContext.Provider>
  );
}

export function usePomodoro() {
  return useContext(PomodoroContext);
}
