import { ViewController } from "./viewController.js";
import { Payment } from "../types/payment.js";

const processingTime = 1500;

export class PaymentController extends ViewController {
  constructor(modal, languageController) {
    super(languageController);
    this.modal = modal;
    this.plan = null;
    this.form = modal.querySelector("#paymentForm");
    this.summary = modal.querySelector("#paymentSummary");
    this.errorList = modal.querySelector("#paymentErrors");
    this.submitButton = modal.querySelector("#paymentSubmit");
    this.successPanel = modal.querySelector("#paymentSuccess");
    this.successText = modal.querySelector("#paymentSuccessText");
  }

  start() {
    this.form.addEventListener("submit", (event) => this.handleSubmit(event));
    this.modal.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => this.close());
    });
    this.modal.addEventListener("click", (event) => {
      if (event.target === this.modal) {
        this.close();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !this.modal.hidden) {
        this.close();
      }
    });
    this.form.elements.cardNumber.addEventListener("input", (event) => {
      event.target.value = this.formatCardNumber(event.target.value);
    });
    this.form.elements.expiry.addEventListener("input", (event) => {
      event.target.value = this.formatExpiry(event.target.value);
    });
    this.languageController.onChange(() => this.updateSummary());
  }

  open(plan) {
    this.plan = plan;
    this.form.reset();
    this.form.hidden = false;
    this.successPanel.hidden = true;
    this.errorList.replaceChildren();
    this.updateSummary();
    this.modal.hidden = false;
    this.form.elements.holder.focus();
  }

  close() {
    this.modal.hidden = true;
  }

  updateSummary() {
    if (!this.plan) {
      return;
    }
    const planName = this.plan.getName(this.language);
    const planPrice = this.plan.getFormattedPrice(this.language);
    this.summary.textContent = `${this.translate("payment.selectedPlan")}: ${planName} · ${planPrice}${this.translate("pricing.perMonth")}`;
  }

  handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(this.form);
    const payment = new Payment(
      this.plan,
      formData.get("holder"),
      formData.get("cardNumber"),
      formData.get("expiry"),
      formData.get("cvv")
    );
    const errors = payment.getErrors();
    this.showErrors(errors);
    if (errors.length === 0) {
      this.process(payment);
    }
  }

  showErrors(errorKeys) {
    this.errorList.replaceChildren(...errorKeys.map((key) => this.createElement("li", "form-error", this.translate(key))));
  }

  process(payment) {
    this.submitButton.disabled = true;
    this.submitButton.textContent = this.translate("payment.processing");
    setTimeout(() => this.showSuccess(payment), processingTime);
  }

  showSuccess(payment) {
    this.submitButton.disabled = false;
    this.submitButton.textContent = this.translate("payment.pay");
    this.form.hidden = true;
    this.successPanel.hidden = false;
    const planName = payment.plan.getName(this.language);
    this.successText.textContent = `${this.translate("payment.success")} ${planName}. ${this.translate("payment.card")}: ${payment.getMaskedCard()}`;
  }

  formatCardNumber(value) {
    return value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  formatExpiry(value) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }
}
