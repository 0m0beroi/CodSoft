/*
  Enhanced calculator script
  - Adds memory (M+, M-, MR, MC)
  - Adds history (stored in localStorage)
  - Adds keyboard support and improved key handling
  - Adds functions: percent, sqrt, toggle-sign, CE, backspace
  - Keeps theme swap logic working with changeTheme()
*/

const lightTheme = "styles/light.css";
const darkTheme = "styles/dark.css";
const sunIcon = "assets/SunIcon.svg";
const moonIcon = "assets/MoonIcon.svg";
const themeIcon = document.getElementById("theme-icon");
const resultEl = document.getElementById("result");
const exprEl = document.getElementById("expression");
const toast = document.getElementById("toast");
const historyListEl = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history");

let memory = 0;
let history = JSON.parse(localStorage.getItem('calc_history') || '[]');

function changeTheme() {
  const theme = document.getElementById("theme");
  setTimeout(() => {
    toast.innerHTML = "Calculator";
  }, 1500);
  if (theme.getAttribute("href") === lightTheme) {
    theme.setAttribute("href", darkTheme);
    if (themeIcon) themeIcon.setAttribute("src", sunIcon);
    toast.innerHTML = "Dark Mode 🌙";
  } else {
    theme.setAttribute("href", lightTheme);
    if (themeIcon) themeIcon.setAttribute("src", moonIcon);
    toast.innerHTML = "Light Mode ☀️";
  }
}

function sanitizeExpression(expr) {
  // allow digits, operators, parentheses, decimal and spaces
  if (!expr || typeof expr !== 'string') return '';
  const allowed = /^[0-9+\-*/(). %]*$/;
  return allowed.test(expr) ? expr : '';
}

function safeEval(expr) {
  const s = sanitizeExpression(expr);
  if (!s) throw new Error('Invalid expression');
  // replace percentage usage: 50% -> (50/100)
  const replaced = s.replace(/(\d+\.?\d*)%/g, '($1/100)');
  // Use Function instead of eval for slightly better scoping
  // This still executes math expressions only because of sanitization above
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${replaced})`)();
}

function updateDisplays() {
  // keep expression small and result main
  exprEl.value = exprEl.dataset.expr || '';
  resultEl.value = resultEl.dataset.value || '';
}

function appendValue(val) {
  // append raw operator/value to expression
  exprEl.dataset.expr = (exprEl.dataset.expr || '') + String(val);
  resultEl.dataset.value = exprEl.dataset.expr;
  updateDisplays();
}

function performAction(action) {
  switch (action) {
    case 'calculate':
      doCalculate();
      break;
    case 'clear':
      clearAll();
      break;
    case 'clear-entry':
      clearEntry();
      break;
    case 'backspace':
      backspace();
      break;
    case 'percent':
      percent();
      break;
    case 'sqrt':
      sqrtFn();
      break;
    case 'toggle-sign':
      toggleSign();
      break;
    case 'mem-add':
      memAdd();
      break;
    case 'mem-sub':
      memSub();
      break;
    case 'mem-recall':
      memRecall();
      break;
    case 'mem-clear':
      memClear();
      break;
    default:
      break;
  }
}

function doCalculate() {
  const expr = (exprEl.dataset.expr || '').replace(/x/g, '*');
  try {
    const value = safeEval(expr);
    addHistory(expr + ' = ' + value);
    exprEl.dataset.expr = '';
    resultEl.dataset.value = String(value);
    updateDisplays();
  } catch (err) {
    resultEl.dataset.value = 'Error';
    updateDisplays();
    setTimeout(() => {
      resultEl.dataset.value = '';
      updateDisplays();
    }, 1200);
  }
}

function clearAll() {
  exprEl.dataset.expr = '';
  resultEl.dataset.value = '';
  updateDisplays();
}

function clearEntry() {
  // clear only current entry (text after last operator)
  const expr = exprEl.dataset.expr || '';
  const newExpr = expr.replace(/[^+\-*/()]*$/,'');
  exprEl.dataset.expr = newExpr;
  resultEl.dataset.value = exprEl.dataset.expr || '';
  updateDisplays();
}

function backspace() {
  const expr = exprEl.dataset.expr || '';
  exprEl.dataset.expr = expr.slice(0, -1);
  resultEl.dataset.value = exprEl.dataset.expr || '';
  updateDisplays();
}

function percent() {
  // turn last number into percent
  const expr = exprEl.dataset.expr || '';
  const replaced = expr.replace(/(\d+\.?\d*)$/,'($1/100)');
  exprEl.dataset.expr = replaced;
  resultEl.dataset.value = exprEl.dataset.expr;
  updateDisplays();
}

function sqrtFn() {
  const expr = exprEl.dataset.expr || '';
  if (!expr) return;
  try {
    const val = safeEval(expr);
    const out = Math.sqrt(Number(val));
    addHistory('√(' + expr + ') = ' + out);
    resultEl.dataset.value = String(out);
    exprEl.dataset.expr = '';
    updateDisplays();
  } catch (e) {
    resultEl.dataset.value = 'Err';
    updateDisplays();
  }
}

function toggleSign() {
  const expr = exprEl.dataset.expr || '';
  // try to toggle sign of last number
  const newExpr = expr.replace(/(\d+\.?\d*)$/,(m)=>{ return '(-'+m+')'; });
  exprEl.dataset.expr = newExpr;
  resultEl.dataset.value = exprEl.dataset.expr;
  updateDisplays();
}

function memAdd() {
  try {
    const val = Number(resultEl.dataset.value || safeEval(exprEl.dataset.expr || '0'));
    memory = Number((memory + val).toPrecision(12));
    showMemoryToast('M+ → ' + memory);
  } catch (e) { showMemoryToast('Err'); }
}

function memSub() {
  try {
    const val = Number(resultEl.dataset.value || safeEval(exprEl.dataset.expr || '0'));
    memory = Number((memory - val).toPrecision(12));
    showMemoryToast('M- → ' + memory);
  } catch (e) { showMemoryToast('Err'); }
}

function memRecall() {
  exprEl.dataset.expr = String(memory);
  resultEl.dataset.value = exprEl.dataset.expr;
  updateDisplays();
}

function memClear() {
  memory = 0;
  showMemoryToast('MC');
}

function showMemoryToast(msg) {
  toast.innerText = msg;
  setTimeout(()=>{ toast.innerText = 'Calculator'; },1200);
}

function addHistory(item) {
  history.unshift({text:item, ts: Date.now()});
  history = history.slice(0, 50);
  localStorage.setItem('calc_history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  historyListEl.innerHTML = '';
  history.forEach(h => {
    const li = document.createElement('li');
    li.textContent = h.text;
    li.title = new Date(h.ts).toLocaleString();
    historyListEl.appendChild(li);
  });
}

function clearHistory() {
  history = [];
  localStorage.removeItem('calc_history');
  renderHistory();
}

// initialize
renderHistory();
clearHistoryBtn.addEventListener('click', clearHistory);

// delegate button clicks
document.addEventListener('click', (ev) => {
  const t = ev.target;
  if (t.tagName === 'INPUT' && t.type === 'button') {
    const action = t.dataset.action;
    const val = t.dataset.value;
    if (action) {
      performAction(action);
    } else if (val !== undefined) {
      appendValue(val);
    }
  }
});

// keyboard support
document.addEventListener('keydown', (e)=>{
  const key = e.key;
  // allow Ctrl/Meta combinations default behaviour
  if (e.ctrlKey || e.metaKey) return;
  if (/^[0-9]$/.test(key)) { appendValue(key); e.preventDefault(); return; }
  if (['+','-','*','/','.','(',')'].includes(key)) { appendValue(key); e.preventDefault(); return; }
  if (key === 'Enter') { performAction('calculate'); e.preventDefault(); return; }
  if (key === 'Backspace') { performAction('backspace'); e.preventDefault(); return; }
  if (key === 'Escape') { performAction('clear'); e.preventDefault(); return; }
  if (key === '%') { performAction('percent'); e.preventDefault(); return; }
});

