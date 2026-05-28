// Element Selectors

const counterDisplay = document.getElementById("counter-display");

let incrementBtn = document.getElementById("increment-btn"); // Bug here?

const resetBtn = document.getElementById("reset-btn");

let wordInput = document.getElementById("word-input");

const upperBtn = document.getElementById("upper-btn");

const clearBtn = document.getElementById("clear-btn");

let lowerBtn = document.getElementById("lower-case-btn");

let counterChar = document.getElementById("counter-char");

let count = 0;

// --- Counter Logic ---

incrementBtn.addEventListener("click", () => {
  count++;

  counterDisplay.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;

  counterDisplay.innerHTML = count;
});

// --- Word Utility Logic ---

upperBtn.addEventListener("click", () => {
  wordInput.value = wordInput.value.toUpperCase();
});

wordInput.addEventListener("input", () => {
  let text = wordInput.value;

  let charCount = text.length;

  counterChar.textContent = charCount;
});

lowerBtn.addEventListener("click", () => {
  wordInput.value = wordInput.value.toLowerCase();
});

clearBtn.addEventListener("click", () => {
  wordInput.value = "";
  counterChar.textContent = 0;
});
