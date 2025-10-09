export class RecipeCardTemplate {
    constructor(recipe) {
        this._recipe = recipe;
    }

    get recipe() {
        return this._recipe;
    }

    sliceText(txt, n = 140) {
        if (!txt) return "";
        const t = txt.trim();
        return t.length <= n ? t : t.slice(0, n).trimEnd() + "…";
    }

    #createCard() {
        const ingredientsList = this._recipe.ingredients
            .map((i) => `<li>${i.ingredient}${i.quantity ? ` — <span class="muted">${i.quantity}${i.unit ? " " + i.unit : ""}</span>` : ""}</li>`)
            .join("");
        return `
            <div class="col-12 col-sm-6 col-lg-4">
              <article class="card recipe-card h-100 shadow-sm border-0">
                <div class="position-relative">
                  <img src="images/${this._recipe.image}" class="card-img-top" alt="${this._recipe.name}" />
                  <span class="badge badge-time"><i class="bi bi-clock"></i> ${this._recipe.time} min</span>
                </div>
                <div class="card-body">
                  <h5 class="card-title mb-2">${this._recipe.name}</h5>
                  <p class="card-text muted mb-3">${this.sliceText(this._recipe.description)}</p>
                  <div class="small fw-semibold text-uppercase text-secondary mb-2">Ingrédients</div>
                  <ul class="ingredients">${ingredientsList}</ul>
                </div>
              </article>
            </div>`;
    }

    renderCard() {
        return this.#createCard();
    }
}