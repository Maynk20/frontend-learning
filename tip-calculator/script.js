const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');
const tipDisplay = document.getElementById('tip-amount');
const totalDisplay = document.getElementById('total-amount');

let selectedTip = 15;

const calculateTip = () => {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseInt(peopleInput.value, 10) || 1;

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
