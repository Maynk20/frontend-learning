const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');
const tipDisplay = document.getElementById('tip-amount');
const totalDisplay = document.getElementById('total-amount');
const errorMsg = document.getElementById('error-msg');

let selectedTip = 15;

const calculateTip = () => {
  // Check empty string first because Number('') turns into 0
  if (billInput.value.trim() === '') {
    errorMsg.textContent = '';
    tipDisplay.textContent = '₹0.00';
    totalDisplay.textContent = '₹0.00';
    return;
  }

  const bill = parseFloat(billInput.value);
  const people = parseInt(peopleInput.value, 10);

  if (Number.isNaN(bill) || bill < 0) {
    errorMsg.textContent = 'Bill amount cannot be negative.';
    return;
  }

  // Splitting by 0 or negative people would give Infinity or wrong totals
  if (Number.isNaN(people) || people < 1) {
    errorMsg.textContent = 'Number of people must be at least 1.';
    return;
  }

  errorMsg.textContent = '';
  const totalTip = bill * (selectedTip / 100);
  const tipPerPerson = totalTip / people;
  const totalPerPerson = (bill + totalTip) / people;

  tipDisplay.textContent = `₹${tipPerPerson.toFixed(2)}`;
  totalDisplay.textContent = `₹${totalPerPerson.toFixed(2)}`;
};

tipButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tipButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    selectedTip = parseInt(button.dataset.tip, 10);
    calculateTip();
  });
});

billInput.addEventListener('input', calculateTip);
peopleInput.addEventListener('input', calculateTip);
