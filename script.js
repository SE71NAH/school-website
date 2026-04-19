const PASSWORD = "CODE";
const ACCESS_KEY = "codebreaker_access";

const form = document.getElementById("loginForm");
const input = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const guess = input.value.trim().toUpperCase();

  if (!guess) {
    showMessage("Access denied: enter the recovered password.", "error");
    return;
  }

  if (guess === PASSWORD) {
    localStorage.setItem(ACCESS_KEY, "granted");
    showMessage("Password accepted. Breach successful. Opening file...", "success-text");
    setTimeout(() => {
      window.location.href = "secret.html";
    }, 550);
  } else {
    showMessage("Access denied. Decode the final classroom message and try again.", "error");
    input.select();
  }
});

function showMessage(text, className) {
  message.textContent = text;
  message.className = `message ${className}`;
}
