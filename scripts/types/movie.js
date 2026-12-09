import { Title } from "./title.js";

export class Movie extends Title {
  constructor(data) {
    super(data);
    this.duration = data.duration;
  }

  getDetail(translate) {
    return `${this.duration} ${translate("detail.minutes")}`;
  }
}
