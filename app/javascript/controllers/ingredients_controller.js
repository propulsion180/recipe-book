import { Controller } from "@hotwired/stimulus";

// Connects to data-controller="ingredients"
export default class extends Controller {
  static targets = ["container", "template"];
  connect() {}

  addIngredient() {
    const content = this.templateTarget.innerHTML.replace(
      /NEW_RECORD/g,
      new Date().getTime(),
    );
    this.containerTarget.insertAdjacentHTML("beforeend", content);
  }

  removeIngredient(event) {
    const row = event.target.closest("[data-ingredient-row]");
    row.remove();
  }
}
