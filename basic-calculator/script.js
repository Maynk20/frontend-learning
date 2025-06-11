const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const opButtons = document.querySelectorAll('.op-btn');
const resultDisplay = document.getElementById('result');

const calculate = (operator) => {
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  let answer = 0;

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
