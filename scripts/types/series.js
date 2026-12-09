import { Title } from "./title.js";

export class Series extends Title {
  constructor(data) {
    super(data);
    this.seasons = data.seasons;
  }

  getDetail(translate) {
    return `${this.seasons} ${translate("detail.seasons")}`;
  }
}
