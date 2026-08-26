// ==========================================================================
// Calculator — NGIT Frontend Week 9
// ==========================================================================

const displayEl = document.getElementById('display');
const historyEl = document.getElementById('history');

let currentValue = '0';   // what's currently shown on the main display
let previousValue = null; // the first operand, stored once an operator is picked
let currentOperator = null;
let resultShown = false;  // true right after "=" was pressed

// ---- Display helpers ------------------------------------------------

function updateDisplay() {
  displayEl.textContent = currentValue;
  displayEl.classList.remove('error');
}

function showError(message) {
  currentValue = message;
  displayEl.textContent = message;
  displayEl.classList.add('error');
  previousValue = null;
  currentOperator = null;
  resultShown = true; // next number press should start fresh
}

function updateHistory(text) {
  historyEl.textContent = text;
}

// ---- Input handlers ---------------------------------------------------

function inputNumber(num) {
  // Start fresh if a result/error was just shown
  if (resultShown) {
    currentValue = '0';
    resultShown = false;
  }

  if (num === '.') {
    // Prevent multiple decimal points in one number
    if (currentValue.includes('.')) return;
    currentValue += '.';
    updateDisplay();
    return;
  }

  currentValue = currentValue === '0' ? num : currentValue + num;
  updateDisplay();
}

function inputOperator(operator) {
  // If an operator was already chosen and user picks another, just swap it
  if (currentOperator && !resultShown) {
    calculate();
  }

  previousValue = currentValue;
  currentOperator = operator;
  resultShown = false;
  currentValue = '0';

  updateHistory(`${previousValue} ${operatorSymbol(operator)}`);
}

function operatorSymbol(op) {
  switch (op) {
    case '/': return '÷';
    case '*': return '×';
    case '-': return '−';
    case '+': return '+';
    default: return '';
  }
}

function clearAll() {
  currentValue = '0';
  previousValue = null;
  currentOperator = null;
  resultShown = false;
  updateHistory('');
  updateDisplay();
}

function deleteLast() {
  if (resultShown) {
    clearAll();
    return;
  }
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
  updateDisplay();
}

function inputPercent() {
  currentValue = (parseFloat(currentValue) / 100).toString();
  updateDisplay();
}

// ---- Core calculation, with Division by Zero handling -----------------

function calculate() {
  if (currentOperator === null || previousValue === null) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result;

  switch (currentOperator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      if (b === 0) {
        // Division by zero — show a clear error instead of Infinity
        updateHistory(`${a} ÷ ${b} =`);
        showError('Error: Cannot divide by zero');
        return;
      }
      result = a / b;
      break;
    default:
      return;
  }

  updateHistory(`${a} ${operatorSymbol(currentOperator)} ${b} =`);
  currentValue = roundResult(result).toString();
  previousValue = null;
  currentOperator = null;
  resultShown = true;
  updateDisplay();
}

function roundResult(num) {
  // Avoid ugly floating point results like 0.1 + 0.2 = 0.30000000000000004
  return Math.round(num * 1e10) / 1e10;
}

// ---- Wire up buttons ----------------------------------------------------

document.querySelectorAll('[data-number]').forEach((btn) => {
  btn.addEventListener('click', () => inputNumber(btn.dataset.number));
});

document.querySelectorAll('[data-operator]').forEach((btn) => {
  btn.addEventListener('click', () => inputOperator(btn.dataset.operator));
});

document.querySelectorAll('[data-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    switch (btn.dataset.action) {
      case 'clear':
        clearAll();
        break;
      case 'delete':
        deleteLast();
        break;
      case 'percent':
        inputPercent();
        break;
      case 'calculate':
        calculate();
        break;
    }
  });
});

// ---- Keyboard support (bonus, not required but nice UX) -----------------

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
  if (e.key === '.') inputNumber('.');
  if (['+', '-', '*', '/'].includes(e.key)) inputOperator(e.key);
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (e.key === 'Backspace') deleteLast();
  if (e.key === 'Escape') clearAll();
});
