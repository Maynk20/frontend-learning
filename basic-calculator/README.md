# Basic Calculator

A two-number calculator supporting addition, subtraction, multiplication, and division.

## What I Learned
- Why checking for empty strings matters before calling `Number()` (since `Number('')` returns `0`).
- Using `Number.isNaN()` to catch non-numeric inputs safely.
- Preventing division by zero so the page doesn't display `Infinity`.
- Using `data-op` attributes so one `calculate()` function can handle all four buttons.
- Cleaning up JavaScript floating-point decimals with `toFixed(4)` and `parseFloat()`.

## How to Run
Open `index.html` in any web browser. No setup or server needed.

## Tech Used
- HTML5
- CSS3 (Flexbox)
- Vanilla JavaScript (ES6)
