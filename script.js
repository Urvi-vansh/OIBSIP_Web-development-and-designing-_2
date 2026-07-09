const display = document.getElementById("display");
const buttons = document.querySelectorAll(".button");

let currentInput = "0";
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentInput;
}

function isOperator(value) {
  return value === "+" || value === "-" || value === "*" || value === "/";
}

function addValue(value) {
  const lastCharacter = currentInput[currentInput.length - 1];

  if (shouldResetDisplay && !isOperator(value)) {
    currentInput = "0";
    shouldResetDisplay = false;
  }

  if (value === "." && currentInput.split(/[\+\-\*\/]/).pop().includes(".")) {
    return;
  }

  if (isOperator(value) && isOperator(lastCharacter)) {
    currentInput = currentInput.slice(0, -1) + value;
    updateDisplay();
    return;
  }

  if (currentInput === "0" && !isOperator(value) && value !== ".") {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLastValue() {
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateDisplay();
}

function calculateResult() {
  try {
    if (isOperator(currentInput[currentInput.length - 1])) {
      currentInput = currentInput.slice(0, -1);
    }

    const result = Function(`"use strict"; return (${currentInput})`)();

    if (!Number.isFinite(result)) {
      currentInput = "Error";
    } else {
      currentInput = String(Number.parseFloat(result.toFixed(10)));
    }
  } catch {
    currentInput = "Error";
  }

  shouldResetDisplay = true;
  updateDisplay();
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value) {
      addValue(value);
    } else if (action === "clear") {
      clearCalculator();
    } else if (action === "delete") {
      deleteLastValue();
    } else if (action === "calculate") {
      calculateResult();
    }
  });
}
