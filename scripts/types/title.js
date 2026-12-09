export class Title {
  constructor({ id, type, title, description, genre, year, rating, image, featured }) {
    this.id = id;
    this.type = type;
    this.title = title;
    this.description = description;
    this.genre = genre;
    this.year = year;
    this.rating = rating;
    this.image = image;
    this.featured = featured;
  }

  getName(language) {
    return this.title[language];
  }

  getDescription(language) {
    return this.description[language];
  }

  getGenre(language) {
    return this.genre[language];
  }

  getDetail() {
    return "";
  }

  isFeatured() {
    return this.featured;
  }

  matchesType(type) {
    return type === "all" || this.type === type;
  }
}
