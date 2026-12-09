import { ViewController } from "./viewController.js";

export class CatalogController extends ViewController {
  constructor(container, titles, languageController, rootPath) {
    super(languageController);
    this.container = container;
    this.titles = titles;
    this.rootPath = rootPath;
    this.currentFilter = "all";
    this.languageController.onChange(() => this.render());
  }

  bindFilters(buttons) {
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.toggle("active", item === button));
        this.currentFilter = button.dataset.filter;
        this.render();
      });
    });
  }

  render() {
    const visibleTitles = this.titles.filter((title) => title.matchesType(this.currentFilter));
    this.container.replaceChildren(...visibleTitles.map((title) => this.createCard(title)));
  }

  createCard(title) {
    const card = this.createElement("article", "card");
    const image = this.createElement("img", "card-image");
    image.src = `${this.rootPath}${title.image}`;
    image.alt = title.getName(this.language);
    image.loading = "lazy";

    const body = this.createElement("div", "card-body");
    body.append(
      this.createElement("span", `card-badge badge-${title.type}`, this.translate(`type.${title.type}`)),
      this.createElement("h3", "card-title", title.getName(this.language)),
      this.createElement("p", "card-meta", `${title.year} · ${title.getGenre(this.language)} · ★ ${title.rating}`),
      this.createElement("p", "card-description", title.getDescription(this.language)),
      this.createElement("p", "card-detail", title.getDetail((key) => this.translate(key)))
    );

    card.append(image, body);
    return card;
  }
}
