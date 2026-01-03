// js/theme.js
const root = document.documentElement;
const themeBtn = document.querySelector("#toggle-theme");

if (themeBtn) {
  // Sæt start-tema (tjek localStorage eller system-præference)
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
    root.classList.add("dark");
  }

  // Opdater ikon/tekst på knap
  function updateButtonIcon() {
    if (root.classList.contains("dark")) {
      themeBtn.textContent = "☀️"; // vis sol i dark mode
    } else {
      themeBtn.textContent = "🌓"; // vis moon i light mode
    }
  }
  updateButtonIcon();

  // Toggle ved klik
  themeBtn.addEventListener("click", () => {
    root.classList.toggle("dark");
    const isDark = root.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateButtonIcon();
  });
}
