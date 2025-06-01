const countDisplay = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease-btn');
const resetBtn = document.getElementById('reset-btn');
const increaseBtn = document.getElementById('increase-btn');

let count = 0;

increaseBtn.addEventListener('click', () => {
  count += 1;
  countDisplay.textContent = count;
});

decreaseBtn.addEventListener('click', () => {
  count -= 1;
  countDisplay.textContent = count;
});

resetBtn.addEventListener('click', () => {
  count = 0;
  countDisplay.textContent = count;
});
