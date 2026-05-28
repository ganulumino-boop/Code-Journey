// --- CRITICAL DATA ARCHITECTURE ---
let globalVaultTotal = 1500000; // MegaCorp starts with $1,500,000 in the vault

// ELEMENT SELECTORS
const revenueInput = document.getElementById("revenue-input");
const processBtn = document.getElementById("process-btn"); // FIXED: ID was 'process-button'
const wipeBtn = document.getElementById("wipe-btn"); // FIXED: Was querySelector without '.' and button had an ID anyway
const logList = document.getElementById("log-list");
const vaultDisplay = document.getElementById("vault-display");

// --- REVENUE PROCESSING ENGINE ---
processBtn.addEventListener("click", function () {
  // FIXED: Convert string input to a Number right away for proper math
  const transactionAmount = Number(revenueInput.value);

  // SCENARIO 1: Client inputs an empty submission or zero/negative numbers
  if (revenueInput.value.trim() === "" || isNaN(transactionAmount)) {
    alert("Transaction rejected: Invalid input.");
    return;
  }

  // MATH CRASH ZONE FIXED: Now adds numbers instead of sticking text together
  globalVaultTotal = globalVaultTotal + transactionAmount;

  // UI UPDATE ZONE: Push a success message into the log panel list
  logList.innerHTML =
    `<li>[SUCCESS] Deposited $${transactionAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })} into vault.</li>` +
    logList.innerHTML;

  // Refresh the gigantic display number
  updateVaultDisplay();

  // Clear the field for next entry
  revenueInput.value = "";
});

// --- EMERGENCY WIPE SYSTEM ---
wipeBtn.addEventListener("click", () => {
  // Completely clear out the vault data back to zero
  globalVaultTotal = 0; // FIXED: Changed comparison operator (==) to assignment operator (=)

  logList.innerHTML =
    `<li class="text-red-400">[WIPE] Vault cleared by administrator.</li>` +
    logList.innerHTML;
  updateVaultDisplay();
});

// --- CORE DISPLAY RENDERER ---
function updateVaultDisplay() {
  // Format the number into a premium currency looking string
  // Example: 1500000 becomes "$1,500,000.00"
  vaultDisplay.textContent =
    "$" +
    globalVaultTotal.toLocaleString("en-US", { minimumFractionDigits: 2 });
}

// RUN IMMEDIATELY ON INITIAL PAGE LOAD SO THE WORLD SEES THE STARTING BALANCE
updateVaultDisplay(); // FIXED: Added parentheses () to actually invoke/run the function
