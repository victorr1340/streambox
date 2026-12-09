const locales = { es: "es-ES", en: "en-GB" };

export class Plan {
  constructor({ id, name, price, highlighted, features }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.highlighted = highlighted;
    this.features = features;
  }

  getName(language) {
    return this.name[language];
  }

  getFeatures(language) {
    return this.features[language];
  }

  getFormattedPrice(language) {
    const formatter = new Intl.NumberFormat(locales[language], { style: "currency", currency: "EUR" });
    return formatter.format(this.price);
  }

  isHighlighted() {
    return this.highlighted;
  }
}
