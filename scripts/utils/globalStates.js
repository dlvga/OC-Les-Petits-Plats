import {getRecipesElements} from "../services/recipesFilterService.js";

let allRecipes = [];
let filteredRecipes = [];
let currentSearchTerm = '';

export const initializeRecipesStore = (recipes) => {
    allRecipes = recipes;
    filteredRecipes = recipes;
};

export const getAllRecipes = () => allRecipes;

// Filtered recipes exposed to the UI
export const getFilteredRecipes = () => filteredRecipes;
export const setFilteredRecipes = (recipes) => { filteredRecipes = recipes; };

// Search term
export const getCurrentSearchTerm = () => currentSearchTerm;
export const setCurrentSearchTerm = (value) => { currentSearchTerm = value; };

// Ingredients
export const getIngredientsList = () => Array.from(getRecipesElements(getFilteredRecipes(), 'ingredients'));

// Appliances & Ustensils
export const getAppliancesList = () => Array.from(getRecipesElements(getFilteredRecipes(), 'appliances'));
export const getUstensilsList = () => Array.from(getRecipesElements(getFilteredRecipes(), 'ustensils'));

// Tags selected
export const tagsSelected = {
    ingredients: new Set(),
    appliances: new Set(),
    ustensils: new Set()
}
