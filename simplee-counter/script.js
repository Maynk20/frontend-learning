const countDisplay = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease-btn');
const resetBtn = document.getElementById('reset-btn');
const increaseBtn = document.getElementById('increase-btn');

let count = 0;

function updateColor() {
  countDisplay.classList.remove('positive', 'negative', 'zero');
  if (count > 0) {
    countDisplay.classList.add('positive');
  } else if (count < 0) {
    countDisplay.classList.add('negative');
  } else {
    countDisplay.classList.add('zero');
  }
}

increaseBtn.addEventListener('click', () => {
  count += 1;
  countDisplay.textContent = count;
  updateColor();
});

decreaseBtn.addEventListener('click', () => {
  count -= 1;
  countDisplay.textContent = count;
  updateColor();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  countDisplay.textContent = count;
  updateColor();
});
