import {displayRecipes} from "./ui/displayRecipes.js";
import {initFiltersManager, renderAllFiltersOptions, filterAllRecipes} from "./ui/filtersManager.js";

const inputValue = document.getElementById('searchInput');
const dataRecipes = await fetch('data/recipes.json');
let recipes = await dataRecipes.json();
export const getAllRecipes = () => recipes;
export const recipesGrid = document.getElementById('recipesGrid');
export let currentSearchTerm = '';


inputValue.addEventListener('input', (e) => {
    console.log(e.target.value);
    console.log('input value', inputValue.value.length);
    currentSearchTerm = e.target.value;
    /*if (e.target.value?.length > 2) {

        function handleSearch(value) {

            // using for...of to loop through recipes
            const startTime = performance.now();
            const recipesArray = searchRecipesWithForLoop(value, getRecipesList());
            const endTime = performance.now();
            console.log(`Temps d'exécution de la boucle For: ${endTime - startTime} millisecondes`);
            if (recipesArray.length === 0) {
                console.log('Aucune recette trouvée');
            } else {
                console.log('recipesArray', recipesArray);
            }

            //using filter to loop through recipes
            const startTimeFilter = performance.now();
            const filteredRecipes = searchRecipesWithFilter(value, getRecipesList());
            const endTimeFilter = performance.now();
            console.log(`Temps d'exécution de la boucle Filter: ${endTimeFilter - startTimeFilter} millisecondes`);
            console.log('filteredRecipes', filteredRecipes);
            return filteredRecipes;
        }
        const recipesFiltered = handleSearch(e.target.value) || recipes;
        setRecipesList(recipesFiltered);
        //displayRecipes(recipesFiltered, recipesGrid);
    } else {
        setRecipesList(recipes);
        //displayRecipes(getRecipesList(), recipesGrid);
    }*/
    filterAllRecipes(currentSearchTerm);
    renderAllFiltersOptions();
})
displayRecipes(recipes, recipesGrid);
initFiltersManager();
