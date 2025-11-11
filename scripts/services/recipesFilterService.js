export function getRecipesElements(recipes, elementType) {
    let elements = null;
    if (elementType === 'ingredients') {
        elements = new Set(recipes.flatMap(recipe => recipe.ingredients.map(ing => ing.ingredient.charAt(0).toUpperCase() + ing.ingredient.slice(1))));
    } else if (elementType === 'appliances') {
        elements = new Set(recipes.map(recipe => recipe.appliance.charAt(0).toUpperCase() + recipe.appliance.slice(1)));
    } else if (elementType === 'ustensils') {
        elements = new Set(recipes.flatMap(recipe => recipe.ustensils.map(ust => ust.charAt(0).toUpperCase() + ust.slice(1))));
    }

    return elements;
}

// Filter recipes based on selected tags
export function filterRecipesByTags(recipes, filters) {
    return recipes.filter(recipe => {
        // Check ingredients
        const ingredientsMatch = [...filters.ingredients].every(filterIngredient =>
            recipe.ingredients.some(recipeIngredient =>
                recipeIngredient.ingredient.toLowerCase().includes(filterIngredient.toLowerCase())
            )
        );

        // Check appliances
        const appliancesMatch = [...filters.appliances].every(filterAppliance =>
            recipe.appliance.toLowerCase().includes(filterAppliance.toLowerCase())
        );

        // Check ustensils
        const ustensilsMatch = [...filters.ustensils].every(filterUstensil =>
            recipe.ustensils.some(recipeUstensil =>
                recipeUstensil.toLowerCase().includes(filterUstensil.toLowerCase())
            )
        );

        return ingredientsMatch && appliancesMatch && ustensilsMatch;
    });
}

function sanitizeInput(input) {
    return input.replace(/[<>&"'`]/g, "");
}

export function searchRecipesWithForLoop(keyword, recipesList) {
    const safeValue = sanitizeInput(keyword).toLowerCase();
    const resultsArray = [];

    for (const recipe of recipesList) {
        const inTitleOrDescription =
            recipe.name.toLowerCase().includes(safeValue) ||
            recipe.description.toLowerCase().includes(safeValue);

        const inIngredients = recipe.ingredients.some(ingredient =>
            ingredient.ingredient.toLowerCase().includes(safeValue)
        );

        if (inTitleOrDescription || inIngredients) {
            resultsArray.push(recipe);
        }
    }

    return resultsArray;
}

export const searchRecipesWithFilter = (keyword, recipesList) => {
    const safeValue = sanitizeInput(keyword).toLowerCase();

    return recipesList.filter(recipe => {
        const inTitleOrDescription =
            recipe.name.toLowerCase().includes(safeValue) ||
            recipe.description.toLowerCase().includes(safeValue);

        const inIngredients = recipe.ingredients.some(ingredient =>
            ingredient.ingredient.toLowerCase().includes(safeValue)
        );

        return inTitleOrDescription || inIngredients;
    });
}
