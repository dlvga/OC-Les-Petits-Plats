import {displayRecipes} from "./ui/displayRecipes.js";
import {initFiltersManager} from "./ui/filtersManager.js";
import {getData} from "./services/dataService.js";

const recipes = await getData();
export const recipesGrid = document.getElementById('recipesGrid');


displayRecipes(recipes, recipesGrid);
await initFiltersManager();
