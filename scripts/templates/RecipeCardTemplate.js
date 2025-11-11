
export class RecipeCardTemplate {
    constructor(recipe) {
        this._recipe = recipe;
    }

    get recipe() {
        return this._recipe;
    }

    #createCard() {
        const ingredientsList = this._recipe.ingredients
            .map((ingredient) => {
                const quantity = ingredient.quantity
                    ? `${ingredient.quantity}${ingredient.unit ? ` ${ingredient.unit}` : ''}`
                    : '';

                return `
                    <li class="ingredient-item">
                        <span class="ingredient-name">${ingredient.ingredient}</span>
                        ${quantity ? `<span class="ingredient-quantity">${quantity}</span>` : ''}
                    </li>
                `;
            })
            .join('');

        return `
            <div class="col-12 col-sm-6 col-lg-4">
              <article class="card recipe-card h-100 border-0">
                <div class="position-relative">
                  <img src="images/${this._recipe.image}" class="card-img-top" alt="${this._recipe.name}" loading="lazy" />
                  <span class="badge badge-time">${this._recipe.time}min</span>
                </div>
                <div class="card-body">
                  <h2 class="card-title">${this._recipe.name}</h2>
                  
                  <div class="mb-3">
                    <div class="section-label">Recette</div>
                    <p class="card-text">${this._recipe.description}</p>
                  </div>
                  
                  <div class="ingredients-section">
                    <div class="section-label">Ingrédients</div>
                    <ul class="ingredients-list">
                        ${ingredientsList}
                    </ul>
                  </div>
                </div>
              </article>
            </div>`;
    }

    renderCard() {
        return this.#createCard();
    }
}
