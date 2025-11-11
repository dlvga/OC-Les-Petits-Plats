import {displayRecipes} from "./ui/displayRecipes.js";
import {initFiltersManager} from "./ui/filtersManager.js";
import {getData} from "./services/dataService.js";
import {initializeRecipesStore} from "./utils/globalStates.js";

const recipes = await getData();
initializeRecipesStore(recipes);
export const recipesGrid = document.getElementById('recipesGrid');


displayRecipes(recipes, recipesGrid);
await initFiltersManager();
