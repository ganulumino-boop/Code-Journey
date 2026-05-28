let revenueInput = document.getElementById("revenue-amount");
let addRevenueBtn = document.getElementById("revenue-btn");
let totalDisplay = document.getElementById("total-display");
let progressBar = document.getElementById("progress-bar");
let clearBtn = document.getElementById("clear-revenue-btn");

let currentTotal = 0;
let goal = 10000;

addRevenueBtn.addEventListener("click", () => {
  let amountAdded = revenueInput.value;

  function addAmount() {
    currentTotal += parseFloat(amountAdded);
  }

  addAmount();

  // Calculate percentage of the goal reached
  let percentage = (currentTotal / goal) * 100;

  // Update the text display and progress bar width style
  totalDisplay.textContent = "$" + currentTotal;
  progressBar.style.width = percentage + "%";

  // Clear input
  revenueInput.value = "";
});

clearBtn.addEventListener("click", () => {
  currentTotal = 0;

  totalDisplay.textContent = "$" + 0;
  progressBar.style.width = 0 + "%";
  revenueInput.value = "";
});
