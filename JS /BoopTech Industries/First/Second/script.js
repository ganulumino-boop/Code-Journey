const billInput = document.getElementById("bill-amount");
const peopleInput = document.getElementById("people-count");
const totalDisplay = document.getElementById("total-display");
const selectElement = document.getElementById("tipSelect");

function calculateBill() {
  const bill = Number(billInput.value) || 0;
  const people = Number(peopleInput.value) || 0;
  let tip = 0;

  if (selectElement.value === "$5tip") {
    tip = 5;
  }

  if (bill === 0 || people === 0) {
    totalDisplay.textContent = "$ 0.00";
    return;
  }

  const share = (bill + tip) / people;
  totalDisplay.textContent = "$ " + share.toFixed(2);
}

billInput.addEventListener("input", calculateBill);
peopleInput.addEventListener("input", calculateBill);
selectElement.addEventListener("change", calculateBill);
