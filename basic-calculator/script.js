const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const opButtons = document.querySelectorAll('.op-btn');
const resultDisplay = document.getElementById('result');
const errorDisplay = document.getElementById('error');

const showError = (msg) => {
  errorDisplay.textContent = msg;
  resultDisplay.textContent = 'Result: —';
};

const calculate = (operator) => {
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();

  // Check empty strings first because Number('') turns into 0
  if (raw1 === '' || raw2 === '') {
    showError('Please enter both numbers.');
    return;
  }

  const a = Number(raw1);
  const b = Number(raw2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    showError('Please enter valid numbers only.');
    return;
  }

  // Stop division by zero so we don't show "Infinity" on the screen
  if (operator === '/' && b === 0) {
    showError('Cannot divide by zero.');
    return;
  }

  errorDisplay.textContent = '';
  let answer;

  if (operator === '+') answer = a + b;
  else if (operator === '-') answer = a - b;
  else if (operator === '*') answer = a * b;
  else if (operator === '/') answer = a / b;

  // Clean up floating-point noise like 0.1 + 0.2 = 0.30000000000000004
  const formatted = Number.isInteger(answer) ? answer : parseFloat(answer.toFixed(4));
  resultDisplay.textContent = `Result: ${formatted}`;
};

opButtons.forEach((button) => {
  button.addEventListener('click', () => {
    calculate(button.dataset.op);
  });
});
