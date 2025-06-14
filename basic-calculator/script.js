const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const opButtons = document.querySelectorAll('.op-btn');
const resultDisplay = document.getElementById('result');
const errorDisplay = document.getElementById('error');

const calculate = (operator) => {
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();

  // Check empty strings first because Number('') turns into 0
  if (raw1 === '' || raw2 === '') {
    errorDisplay.textContent = 'Please enter both numbers.';
    resultDisplay.textContent = 'Result: —';
    return;
  }

  const a = Number(raw1);
  const b = Number(raw2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    errorDisplay.textContent = 'Please enter valid numbers only.';
    resultDisplay.textContent = 'Result: —';
    return;
  }

  errorDisplay.textContent = '';
  let answer;

  if (operator === '+') answer = a + b;
  else if (operator === '-') answer = a - b;
  else if (operator === '*') answer = a * b;
  else if (operator === '/') answer = a / b;

  resultDisplay.textContent = `Result: ${answer}`;
};

opButtons.forEach((button) => {
  button.addEventListener('click', () => {
    calculate(button.dataset.op);
  });
});
