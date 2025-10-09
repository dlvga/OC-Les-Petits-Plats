import {getRecipesElements} from "../services/recipesFilterService.js";

let ingredientsList = [];
let ingredientsFilterList = [];
let recipesList = recipes;

export const getIngredientsList = () => Array.from(getRecipesElements(getRecipesList(), 'ingredients'));
//export const setIngredientsList = (ingredients) => { ingredientsList = ingredients; };
export const addFilterIngredient = (filter) => { ingredientsFilterList.push(filter); };
export const removeFilterIngredient = (filter) => {
    ingredientsFilterList = ingredientsFilterList.filter(f => f !== filter);
};

export const getIngredientsFilterList = () => ingredientsFilterList;
export const clearIngredientsFilterList = () => { ingredientsFilterList = []; };

export const getAppliancesList = () => Array.from(getRecipesElements(getRecipesList(), 'appliances'));
export const getUstensilsList = () => Array.from(getRecipesElements(getRecipesList(), 'ustensils'));

// Recipes
export const getRecipesList = () => recipesList;
export const setRecipesList = (recipes) => { recipesList = recipes; };

//Tags selected
export const tagsSelected = {
    ingredients:new Set(),
    appliances:new Set(),
    ustensils:new Set()
}
