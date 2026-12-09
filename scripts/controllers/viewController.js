export class ViewController {
  constructor(languageController) {
    this.languageController = languageController;
  }

  get language() {
    return this.languageController.language;
  }

  translate(key) {
    return this.languageController.translate(key);
  }

  createElement(tagName, className, text = "") {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
  }
}
