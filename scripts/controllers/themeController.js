const themeIcons = { dark: "☀️", light: "🌙" };

export class ThemeController {
  constructor(button) {
    this.button = button;
    this.theme = localStorage.getItem("theme") ?? "dark";
  }

  start() {
    this.applyTheme();
    this.button.addEventListener("click", () => this.toggle());
  }

  toggle() {
    this.theme = this.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", this.theme);
    this.applyTheme();
  }

  applyTheme() {
    document.documentElement.dataset.theme = this.theme;
    this.button.textContent = themeIcons[this.theme];
  }
}
