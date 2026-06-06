import { useState, useContext } from 'react';
import { Play, Pause, RotateCcw, Trash2 } from 'lucide-react';
import { PomodoroContext } from '../context/PomodoroContext';

export default function PomodoroTimer() {
  const { timer, isRunning, sessions, startTimer, pauseTimer, resumeTimer, resetTimer, resetSessions } = useContext(PomodoroContext);
  const [mode, setMode] = useState('work');
  const [customMinutes, setCustomMinutes] = useState('25');
  const [customSeconds, setCustomSeconds] = useState('0');
  const [showCustom, setShowCustom] = useState(false);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const formatDuration = (start, end) => {
    const ms = new Date(end) - new Date(start);
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    if (m === 0) return `${s}s`;
    if (s === 0) return `${m}m`;
    return `${m}m ${s}s`;
  };

  const getSessionLabel = (type) => {
    if (type === 'shortBreak') return 'Short Break';
    if (type === 'longBreak') return 'Long Break';
    return 'Work Session';
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    const defaults = { work: [1500, '25', '0'], shortBreak: [300, '5', '0'], longBreak: [900, '15', '0'] };
    const [secs, min, sec] = defaults[newMode];
    setCustomMinutes(min);
    setCustomSeconds(sec);
    resetTimer();
    startTimer(newMode, secs);
  };

  const handleStart = () => {
    if (!isRunning) {
      if (timer.secondsLeft === 0) {
        const defaults = { work: 1500, shortBreak: 300, longBreak: 900 };
        startTimer(mode, defaults[mode]);
      } else {
        resumeTimer();
      }
    } else {
      pauseTimer();
    }
  };

  const handleCustomTime = (e) => {
    e.preventDefault();
    const min = parseInt(customMinutes) || 0;
    const sec = parseInt(customSeconds) || 0;
    if (min === 0 && sec === 0) { alert('Please enter a valid time'); return; }
    if (min > 180) { alert('Time must be under 180 minutes'); return; }
    startTimer(mode, min * 60 + sec);
    setShowCustom(false);
  };

  const modeColors = { work: '#E91E63', shortBreak: '#10B981', longBreak: '#6366F1' };
  const bgColors = { work: '#FCE7F3', shortBreak: '#D1FAE5', longBreak: '#E0E7FF' };
  const progress = timer.secondsLeft > 0 ? timer.secondsLeft : 0;
  const totalSeconds = mode === 'work' ? 1500 : mode === 'shortBreak' ? 300 : 900;
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference * (1 - progress / totalSeconds);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">⏱️ Pomodoro Timer</h1>

      {/* Mode selector */}
      <div className="flex gap-2 mb-8 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
        {[
          { key: 'work', label: 'Work' },
          { key: 'shortBreak', label: 'Short Break' },
          { key: 'longBreak', label: 'Long Break' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
              mode === key ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
            style={{ backgroundColor: mode === key ? modeColors[key] : 'transparent' }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Timer circle */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-48 h-48 mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="80" fill="none" stroke="#E5E7EB" strokeWidth="10" />
            <circle
              cx="90" cy="90" r="80" fill="none"
              stroke={modeColors[mode]} strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-gray-900">{formatTime(timer.secondsLeft)}</span>
            <span className="text-xs text-gray-500 capitalize mt-1">{getSessionLabel(mode)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleStart}
            className="w-14 h-14 rounded-full text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
            style={{ backgroundColor: modeColors[mode] }}
          >
            {isRunning ? <Pause size={22} /> : <Play size={22} />}
          </button>
          <button
            onClick={resetTimer}
            className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {/* Custom time */}
        <button onClick={() => setShowCustom(!showCustom)} className="mt-4 text-sm text-primary hover:underline font-medium">
          {showCustom ? 'Hide custom time' : 'Set custom time'}
        </button>
        {showCustom && (
          <form onSubmit={handleCustomTime} className="flex items-center gap-2 mt-3">
            <input type="number" min="0" max="180" value={customMinutes} onChange={e => setCustomMinutes(e.target.value)} className="w-16 border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="min" />
            <span className="text-gray-400">:</span>
            <input type="number" min="0" max="59" value={customSeconds} onChange={e => setCustomSeconds(e.target.value)} className="w-16 border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="sec" />
            <button type="submit" className="bg-primary text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-primary-dark">Set</button>
          </form>
        )}
      </div>

      {/* Sessions */}
      <div className="flex items-center justify-between mb-3">
        <p className="font-semibold text-gray-900">Session History ({sessions.length})</p>
        {sessions.length > 0 && (
          <button onClick={() => { if (confirm('Clear all sessions?')) resetSessions(); }} className="text-xs text-red-500 hover:underline font-semibold">
            Clear All
          </button>
        )}
      </div>

      {sessions.length > 0 ? (
        <div className="space-y-2">
          {sessions.filter(s => s.completed).map(s => (
            <div key={s.id} className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: bgColors[s.type] || '#FCE7F3' }}>
                <span className="text-lg">⏱️</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm">{getSessionLabel(s.type)}</p>
                <p className="text-xs text-gray-400">
                  {s.start && s.end ? formatDuration(s.start, s.end) : ''} • {s.end ? new Date(s.end).toLocaleDateString() : ''}
                </p>
              </div>
              <button onClick={() => { if (confirm('Delete this session?')) resetSessions(s.id); }} className="text-red-400 hover:text-red-600 p-1">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-2">⏱️</p>
          <p className="font-semibold text-gray-900 mb-1">No sessions yet</p>
          <p className="text-sm text-gray-400">Start your first Pomodoro session</p>
        </div>
      )}
    </div>
  );
}
