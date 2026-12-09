export class LanguageController {
  constructor(translations) {
    this.translations = translations;
    this.language = localStorage.getItem("language") ?? "es";
    this.listeners = [];
  }

  translate(key) {
    return this.translations[this.language][key] ?? key;
  }

  onChange(listener) {
    this.listeners.push(listener);
  }

  bindSelector(select) {
    select.value = this.language;
    select.addEventListener("change", () => this.setLanguage(select.value));
  }

  setLanguage(language) {
    this.language = language;
    localStorage.setItem("language", language);
    this.applyTranslations();
    this.listeners.forEach((listener) => listener(language));
  }

  applyTranslations() {
    document.documentElement.lang = this.language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = this.translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-label]").forEach((element) => {
      element.setAttribute("aria-label", this.translate(element.dataset.i18nLabel));
      element.title = this.translate(element.dataset.i18nLabel);
    });
  }
}
