const display = document.getElementById('display');
const keys = document.getElementById('keys');
let current = '';
let previous = '';
let operator = null;

function updateDisplay(value){
  display.textContent = value || '0';
}

function clearAll(){
  current = '';
  previous = '';
  operator = null;
  updateDisplay('0');
}

function backspace(){
  current = current.slice(0, -1);
  updateDisplay(current || '0');
}

function inputNumber(num){
  if(num === '.' && current.includes('.')) return;
  if(num === '0' && current === '0') return;
  current = current === '0' ? num : current + num;
  updateDisplay(current);
}

function chooseOperator(op){
  if(current === '' && previous === '') return;
  if(previous !== '' && current !== ''){
    compute();
  }
  else if(current !== ''){
    previous = current;
  }
  current = '';
  operator = op;
}

function compute(){
  const a = parseFloat(previous);
  const b = parseFloat(current);
  if(isNaN(a) || isNaN(b)) return;
  let result = 0;
  if(operator === '+') result = a + b;
  else if(operator === '-') result = a - b;
  else if(operator === '*') result = a * b;
  else if(operator === '/') result = b === 0 ? 'Error' : a / b;
  result = (typeof result === 'number') ? parseFloat(result.toFixed(8)) : result;
  updateDisplay(String(result));
  previous = String(result);
  current = '';
  operator = null;
}

keys.addEventListener('click', e => {
  const target = e.target;
  if(!target.matches('button')) return;
  const number = target.dataset.number;
  const action = target.dataset.action;
  if(number !== undefined){
    inputNumber(number);
    return;
  }
  if(action === 'clear'){
    clearAll();
    return;
  }
  if(action === 'back'){
    backspace();
    return;
  }
  if(action === 'operator'){
    const op = target.textContent.trim();
    chooseOperator(op);
    return;
  }
  if(action === 'equals'){
    compute();
    return;
  }
});

document.addEventListener('keydown', e => {
  const key = e.key;
  if((key >= '0' && key <= '9') || key === '.'){
    inputNumber(key);
    return;
  }
  if(key === 'Backspace'){
    backspace();
    return;
  }
  if(key === 'Enter' || key === '='){
    compute();
    return;
  }
  if(['+','-','*','/'].includes(key)){
    chooseOperator(key);
    return;
  }
  if(key.toLowerCase() === 'c'){
    clearAll();
  }
});
