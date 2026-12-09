import { Movie } from "../types/movie.js";
import { Series } from "../types/series.js";
import { Game } from "../types/game.js";
import { Plan } from "../types/plan.js";

const titleTypes = { movie: Movie, series: Series, game: Game };

export class DataController {
  constructor(rootPath) {
    this.rootPath = rootPath;
  }

  async loadJson(fileName) {
    const response = await fetch(`${this.rootPath}data/${fileName}`);
    if (!response.ok) {
      throw new Error(`Cannot load ${fileName}`);
    }
    return response.json();
  }

  async getTranslations() {
    return this.loadJson("translations.json");
  }

  async getTitles() {
    const items = await this.loadJson("titles.json");
    return items.map((item) => this.createTitle(item));
  }

  async getPlans() {
    const items = await this.loadJson("plans.json");
    return items.map((item) => new Plan(item));
  }

  createTitle(item) {
    const TitleType = titleTypes[item.type];
    return new TitleType(item);
  }
}
