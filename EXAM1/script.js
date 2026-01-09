const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

buttons.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  const value = e.target.innerText;

  if (value === "=") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (value === "C") {
    display.value = "";
  } else {
    display.value += value;
  }
});
