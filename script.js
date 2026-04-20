const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.value = "";
    } 
    else if (value === "DEL") {
      display.value = display.value.slice(0, -1);
    }
    else if (value === "=") {
      try {
        display.value = Function('return ' + display.value)();
      } catch {
        display.value = "Error";
      }
    } 
    else {
      display.value += value;
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    display.value += key;
  } else if (key === "Enter") {
    try {
      display.value = Function('return ' + display.value)();
    } catch {
      display.value = "Error";
    }
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key.toLowerCase() === "c") {
    display.value = "";
  }
});