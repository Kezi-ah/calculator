const inputDisplay = document.getElementById("input");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      inputDisplay.textContent = "";
      resultDisplay.textContent = "";
    } 
    else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      inputDisplay.textContent = currentInput;
    } 
    else if (value === "=") {
      try {
        let result = eval(currentInput);
        resultDisplay.textContent = result;
      } catch {
        resultDisplay.textContent = "Error";
      }
    } 
    else {
      currentInput += value;
      inputDisplay.textContent = currentInput;
    }
  });
});
