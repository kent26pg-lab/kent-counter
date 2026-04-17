let count = 0;
const plusBtn = document.getElementById("PlusBtn");
const restBtn = document.getElementById("ResBtn");
const minusBtn = document.getElementById("MinusBtn");
const display = document.getElementById("Counter");

plusBtn.addEventListener("click", () => {
  count++;
  display.innerHTML = count;
});

minusBtn.addEventListener("click", () => {
  count--;
  display.innerHTML = count;
});

restBtn.addEventListener("click", () => {
  count = 0;
  display.innerHTML = count;
});