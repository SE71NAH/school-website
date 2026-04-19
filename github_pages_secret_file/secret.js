const ACCESS_KEY = "codebreaker_access";
const secretPanel = document.getElementById("secretPanel");
const lockedPanel = document.getElementById("lockedPanel");
const resetBtn = document.getElementById("resetAccessBtn");

if (localStorage.getItem(ACCESS_KEY) !== "granted") {
  secretPanel.classList.add("hidden");
  lockedPanel.classList.remove("hidden");
}

resetBtn?.addEventListener("click", () => {
  localStorage.removeItem(ACCESS_KEY);
  window.location.href = "index.html";
});
