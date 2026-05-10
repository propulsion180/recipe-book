import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="character-counter"
export default class extends Controller {
  static targets = ["input", "count"]
  static values = {max: Number}

  connect() {
    this.updateCount()
  }

  updateCount() {
    const remaining = this.maxValue - this.inputTarget.value.length
    this.countTarget.textContent = `${remaining} characters remaining`
    this.countTarget.style.color = remaining < 20 ? "red" : "gray"
  }
}
