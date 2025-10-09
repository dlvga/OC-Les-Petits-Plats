import {RecipeCardTemplate} from "../templates/RecipeCardTemplate.js";

export function displayRecipes(recipes, container) {
    if (recipes.length === 0) {
        container.innerHTML = `<p class="text-center">Aucune recette ne correspond à votre recherche.</p>`;
        return;
    }
    container.innerHTML = '';
    recipes.forEach(recipe => {
        const recipeTemplate = new RecipeCardTemplate(recipe);
        const recipeCardHTML = recipeTemplate.renderCard();
        container.innerHTML += recipeCardHTML;
    })
}