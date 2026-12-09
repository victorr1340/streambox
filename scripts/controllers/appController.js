import { DataController } from "./dataController.js";
import { LanguageController } from "./languageController.js";
import { ThemeController } from "./themeController.js";
import { CatalogController } from "./catalogController.js";
import { PricingController } from "./pricingController.js";
import { PaymentController } from "./paymentController.js";

export class AppController {
  constructor(rootPath) {
    this.rootPath = rootPath;
    this.dataController = new DataController(rootPath);
    this.languageController = null;
  }

  async start() {
    new ThemeController(document.getElementById("themeToggle")).start();
    try {
      await this.startLanguage();
      await this.startPage(document.body.dataset.page);
    } catch (error) {
      this.showLoadError(error);
    }
  }

  async startLanguage() {
    const translations = await this.dataController.getTranslations();
    this.languageController = new LanguageController(translations);
    this.languageController.bindSelector(document.getElementById("languageSelect"));
    this.languageController.applyTranslations();
  }

  async startPage(page) {
    const pages = {
      home: () => this.startHome(),
      catalog: () => this.startCatalog(),
      pricing: () => this.startPricing()
    };
    await pages[page]();
  }

  async startHome() {
    const titles = await this.dataController.getTitles();
    const featuredTitles = titles.filter((title) => title.isFeatured());
    const container = document.getElementById("featuredGrid");
    new CatalogController(container, featuredTitles, this.languageController, this.rootPath).render();
  }

  async startCatalog() {
    const titles = await this.dataController.getTitles();
    const container = document.getElementById("catalogGrid");
    const catalogController = new CatalogController(container, titles, this.languageController, this.rootPath);
    catalogController.bindFilters(document.querySelectorAll("[data-filter]"));
    catalogController.render();
  }

  async startPricing() {
    const plans = await this.dataController.getPlans();
    const paymentController = new PaymentController(document.getElementById("paymentModal"), this.languageController);
    paymentController.start();
    const container = document.getElementById("plansGrid");
    new PricingController(container, plans, this.languageController, paymentController).render();
  }

  showLoadError(error) {
    const message = document.createElement("p");
    message.className = "load-error";
    message.textContent = `No se han podido cargar los datos / Data could not be loaded (${error.message}). Abre el proyecto con Live Server.`;
    document.querySelector("main").prepend(message);
  }
}
