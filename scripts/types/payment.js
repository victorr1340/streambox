export class Payment {
  constructor(plan, holder, cardNumber, expiry, cvv) {
    this.plan = plan;
    this.holder = holder.trim();
    this.cardNumber = cardNumber.replace(/\s/g, "");
    this.expiry = expiry.trim();
    this.cvv = cvv.trim();
  }

  isValidHolder() {
    return this.holder.length >= 3;
  }

  isValidCardNumber() {
    return /^\d{16}$/.test(this.cardNumber);
  }

  isValidExpiry() {
    const match = /^(\d{2})\/(\d{2})$/.exec(this.expiry);
    if (!match) {
      return false;
    }
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) {
      return false;
    }
    const lastDayOfMonth = new Date(year, month, 0, 23, 59, 59);
    return lastDayOfMonth >= new Date();
  }

  isValidCvv() {
    return /^\d{3}$/.test(this.cvv);
  }

  getErrors() {
    const checks = [
      [this.isValidHolder(), "error.holder"],
      [this.isValidCardNumber(), "error.cardNumber"],
      [this.isValidExpiry(), "error.expiry"],
      [this.isValidCvv(), "error.cvv"]
    ];
    return checks.filter(([isValid]) => !isValid).map(([, errorKey]) => errorKey);
  }

  getMaskedCard() {
    return `**** **** **** ${this.cardNumber.slice(-4)}`;
  }
}
