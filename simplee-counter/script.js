const countDisplay = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease-btn');
const resetBtn = document.getElementById('reset-btn');
const increaseBtn = document.getElementById('increase-btn');

let count = 0;

// Update the number and swap color classes in one helper so buttons stay simple
const updateDisplay = () => {
  countDisplay.textContent = count;
  countDisplay.classList.remove('positive', 'negative', 'zero');

  if (count > 0) {
    countDisplay.classList.add('positive');
  } else if (count < 0) {
    countDisplay.classList.add('negative');
  } else {
    countDisplay.classList.add('zero');
  }
};

increaseBtn.addEventListener('click', () => {
  count += 1;
  updateDisplay();
});

decreaseBtn.addEventListener('click', () => {
  count -= 1;
  updateDisplay();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateDisplay();
});
