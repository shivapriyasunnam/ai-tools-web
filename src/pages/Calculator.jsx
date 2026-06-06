import { useState } from 'react';

const BUTTONS = [
  ['AC', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operation, setOperation] = useState(null);
  const [shouldReset, setShouldReset] = useState(false);

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleNumber = (num) => {
    if (shouldReset) { setDisplay(String(num)); setShouldReset(false); return; }
    setDisplay(display === '0' ? String(num) : display + num);
  };

  const handleDecimal = () => {
    if (shouldReset) { setDisplay('0.'); setShouldReset(false); return; }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const handleOp = (op) => {
    const cur = parseFloat(display);
    if (previous !== null && !shouldReset) {
      const result = calculate(previous, cur, operation);
      const formatted = Number.isInteger(result) ? String(result) : parseFloat(result.toFixed(8)).toString();
      setDisplay(formatted);
      setPrevious(result);
    } else {
      setPrevious(cur);
    }
    setOperation(op);
    setShouldReset(true);
  };

  const handleEquals = () => {
    if (operation === null || previous === null) return;
    const cur = parseFloat(display);
    const result = calculate(previous, cur, operation);
    const formatted = Number.isInteger(result) ? String(result) : parseFloat(result.toFixed(8)).toString();
    setDisplay(formatted);
    setPrevious(null);
    setOperation(null);
    setShouldReset(true);
  };

  const handleClear = () => { setDisplay('0'); setPrevious(null); setOperation(null); setShouldReset(false); };
  const handleToggleSign = () => setDisplay(String(parseFloat(display) * -1));
  const handlePercent = () => setDisplay(String(parseFloat(display) / 100));

  const handlePress = (btn) => {
    if (btn === 'AC') { handleClear(); return; }
    if (btn === '+/-') { handleToggleSign(); return; }
    if (btn === '%') { handlePercent(); return; }
    if (btn === '.') { handleDecimal(); return; }
    if (btn === '=') { handleEquals(); return; }
    if (['+', '-', '×', '÷'].includes(btn)) { handleOp(btn); return; }
    handleNumber(btn);
  };

  const isOp = (b) => ['+', '-', '×', '÷'].includes(b);
  const isTopRow = (b) => ['AC', '+/-', '%'].includes(b);

  return (
    <div className="max-w-xs mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧮 Calculator</h1>

      <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-xl">
        {/* Display */}
        <div className="p-6 pb-4">
          {operation && previous !== null && (
            <p className="text-right text-gray-500 text-sm mb-1">{previous} {operation}</p>
          )}
          <p className="text-right text-white font-light" style={{ fontSize: display.length > 10 ? '24px' : display.length > 7 ? '32px' : '48px' }}>
            {display}
          </p>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-0.5 bg-gray-800 p-0.5">
          {BUTTONS.map((row, ri) =>
            row.map((btn, ci) => {
              const isEquals = btn === '=';
              const isZero = btn === '0';
              const isOperator = isOp(btn);
              const isTop = isTopRow(btn);

              return (
                <button
                  key={`${ri}-${ci}`}
                  onClick={() => handlePress(btn)}
                  className={`
                    flex items-center justify-center text-xl font-medium py-5 transition-all active:scale-95
                    ${isZero ? 'col-span-2 justify-start pl-8' : ''}
                    ${isOperator ? 'bg-amber-500 text-white hover:bg-amber-400' : ''}
                    ${isTop ? 'bg-gray-400 text-gray-900 hover:bg-gray-300' : ''}
                    ${!isOperator && !isTop ? 'bg-gray-700 text-white hover:bg-gray-600' : ''}
                    ${operation === btn && shouldReset && isOperator ? 'bg-white text-amber-500' : ''}
                  `}
                >
                  {btn}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
