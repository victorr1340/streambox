import { Title } from "./title.js";

export class Game extends Title {
  constructor(data) {
    super(data);
    this.platforms = data.platforms;
  }

  getDetail(translate) {
    return `${translate("detail.platforms")}: ${this.platforms.join(", ")}`;
  }
}
