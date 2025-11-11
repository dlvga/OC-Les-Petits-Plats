import {RecipeCardTemplate} from "../templates/RecipeCardTemplate.js";

export function displayRecipes(recipes, container, searchTerm = '') {
    const heading = container.querySelector('[data-grid-heading]');

    const restoreHeading = () => {
        if (heading) {
            container.appendChild(heading);
        }
    };

    if (recipes.length === 0) {
        container.innerHTML = '';
        restoreHeading();

        const emptyMessage = document.createElement('div');
        emptyMessage.className = 'col-12 text-center py-5';
        emptyMessage.innerHTML = `
            <p class="h5 text-muted">
                Aucune recette ne contient « ${searchTerm} » vous pouvez chercher «
                tarte aux pommes », « poisson », etc.
            </p>`;

        container.appendChild(emptyMessage);
        updateRecipesCount(0);
        return;
    }
    container.innerHTML = '';
    restoreHeading();

    const fragment = document.createDocumentFragment();
    recipes.forEach(recipe => {
        const recipeTemplate = new RecipeCardTemplate(recipe);
        const recipeCardHTML = recipeTemplate.renderCard();
        const wrapper = document.createElement('div');
        wrapper.innerHTML = recipeCardHTML;
        fragment.append(...wrapper.children);
    });
    container.appendChild(fragment);
    updateRecipesCount(recipes.length);
}

function updateRecipesCount(count) {
    const countElement = document.getElementById('recipesCount');
    if (countElement) {
        countElement.textContent = count;
    }
}
