import {getRecipesElements} from "../services/recipesFilterService.js";
import {getData} from "../services/dataService.js";

let recipesList = await getData();
let currentSearchTerm = '';

// Recipes
export const getRecipesList = () => recipesList;
export const setRecipesList = (recipes) => { recipesList = recipes; };

// Search term
export const getCurrentSearchTerm = () => currentSearchTerm;
export const setCurrentSearchTerm = (value) => { currentSearchTerm = value; };

// Ingredients
export const getIngredientsList = () => Array.from(getRecipesElements(getRecipesList(), 'ingredients'));

// Appliances & Ustensils
export const getAppliancesList = () => Array.from(getRecipesElements(getRecipesList(), 'appliances'));
export const getUstensilsList = () => Array.from(getRecipesElements(getRecipesList(), 'ustensils'));

// Tags selected
export const tagsSelected = {
    ingredients: new Set(),
    appliances: new Set(),
    ustensils: new Set()
}
