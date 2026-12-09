import { ViewController } from "./viewController.js";

export class PricingController extends ViewController {
  constructor(container, plans, languageController, paymentController) {
    super(languageController);
    this.container = container;
    this.plans = plans;
    this.paymentController = paymentController;
    this.languageController.onChange(() => this.render());
  }

  render() {
    this.container.replaceChildren(...this.plans.map((plan) => this.createPlanCard(plan)));
  }

  createPlanCard(plan) {
    const card = this.createElement("article", plan.isHighlighted() ? "plan plan-highlighted" : "plan");

    if (plan.isHighlighted()) {
      card.append(this.createElement("span", "plan-tag", this.translate("pricing.popular")));
    }

    const price = this.createElement("p", "plan-price", plan.getFormattedPrice(this.language));
    price.append(this.createElement("span", "plan-period", this.translate("pricing.perMonth")));

    const featureList = this.createElement("ul", "plan-features");
    featureList.append(...plan.getFeatures(this.language).map((feature) => this.createElement("li", "plan-feature", feature)));

    const button = this.createElement("button", "button plan-button", this.translate("pricing.subscribe"));
    button.type = "button";
    button.addEventListener("click", () => this.paymentController.open(plan));

    card.append(this.createElement("h3", "plan-name", plan.getName(this.language)), price, featureList, button);
    return card;
  }
}
