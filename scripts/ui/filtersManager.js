import {
    getAppliancesList,
    getIngredientsList,
    getUstensilsList,
    setRecipesList,
    tagsSelected
} from "../utils/globalStates.js";
import {filterRecipes, searchRecipesWithFilter} from "../services/recipesFilterService.js";
import {displayRecipes} from "./displayRecipes.js";
import {currentSearchTerm, getAllRecipes, recipesGrid} from "../index.js";

const tagsContainer = document.querySelector('#activeTags');

const filtersInputs = {
    ingredients: document.querySelector('input[data-filter="ingredients"]'),
    appliances:  document.querySelector('input[data-filter="appliances"]'),
    ustensils:   document.querySelector('input[data-filter="ustensils"]'),
};

const filtersDropdowns = {
    ingredients: document.querySelector('div[data-list="ingredients"]'),
    appliances:  document.querySelector('div[data-list="appliances"]'),
    ustensils:   document.querySelector('div[data-list="ustensils"]'),
}

function attachFilterInputListeners() {
    Object.entries(filtersInputs).forEach(([filterType, filterValue]) => {
        filterValue.addEventListener("input", (event) => {
            const inputValue = event.target.value.toLowerCase();
            const dropdown = filtersDropdowns[filterType];
            const options = dropdown.querySelectorAll(".filterOption");

            options.forEach(option => {
                const optionText = option.textContent.toLowerCase();
                if (optionText.includes(inputValue)) {
                    option.style.display = "block";
                } else {
                    option.style.setProperty("display", "none", "important");
                }
            });
        });
    })
}


function renderFiltersOptions(dropDownContainer, filterType) {
    // Clear existing options
    dropDownContainer.innerHTML = '';

    // Get the list of unique items for the filter type
    let itemsList = [];
    switch (filterType) {
        case 'ingredients':
            itemsList = getIngredientsList();
            break;
        case 'appliances':
            itemsList = getAppliancesList();
            break;
        case 'ustensils':
            itemsList = getUstensilsList();
            break;
        default:
            throw new Error(`Unknown filter type: ${filterType}`);
    }

    // Create and append options to the dropdown
    itemsList.sort().forEach(item => {
        const isSelected = tagsSelected[filterType].has(item);
        const activeClass = isSelected ? 'active' : '';
        const disabledAttr = isSelected ? 'disabled' : '';

        const tagButton = `<button type="button"
        class="list-group-item list-group-item-action d-flex justify-content-between align-items-center filterOption ${activeClass}"
        data-filter-value="${item}"${disabledAttr}>
        <span>${item}</span>
        </button>`;

        dropDownContainer.innerHTML += tagButton;

    });
}

export function renderAllFiltersOptions() {
    renderFiltersOptions(filtersDropdowns.ingredients, 'ingredients');
    renderFiltersOptions(filtersDropdowns.appliances, 'appliances');
    renderFiltersOptions(filtersDropdowns.ustensils, 'ustensils');
}

export function filterAllRecipes(searchTerm = '', selectedTags = tagsSelected) {
    let recipes = getAllRecipes();

    if (searchTerm && searchTerm.length > 2) {
        recipes = searchRecipesWithFilter(searchTerm, recipes);
    }

    recipes = filterRecipes(recipes, selectedTags);

    setRecipesList(recipes);
    displayRecipes(recipes, recipesGrid);
    return recipes;
}


function renderFilterTag(filterType, filterValue) {
    if (!tagsSelected[filterType].has(filterValue)) {
        tagsContainer.innerHTML += `<span class="badge text-bg-secondary d-inline-flex align-items-center gap-2" data-tag="${filterType}" data-value="${encodeURIComponent(filterValue)}">
            ${filterValue}
            <button class="p-0 ms-1 small-close-btn" title="Retirer" data-action="remove-tag" data-filter-type="${filterType}" data-filter-value="${encodeURIComponent(filterValue)}">&times;</button>
        </span>`;
    }
}

function attachTagsRemovalListener() {
    tagsContainer.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="remove-tag"]')) {
            const button = e.target.closest('[data-action="remove-tag"]');
            const tagFilterType = button.dataset.filterType;
            const tagFilterValue = decodeURIComponent(button.dataset.filterValue);

            // Supprimer le tag de la sélection
            tagsSelected[tagFilterType].delete(tagFilterValue);

            // Supprimer l'élément du DOM
            button.closest('.badge').remove();

            // Réappliquer les filtres et mettre à jour les options
            filterAllRecipes(currentSearchTerm);
            renderAllFiltersOptions();
        }
    });
}

function attachFiltersOptionsListeners() {
    Object.entries(filtersDropdowns).forEach(([filterType, dropdown]) => {
        dropdown.addEventListener("click", (e) => {
            if (e.target.closest('.filterOption')) {
                const button = e.target.closest('.filterOption');
                const filterValue = button.querySelector('span').textContent;

                renderFilterTag(filterType, filterValue);
                console.log(`Filtre sélectionné: ${filterValue} dans la catégorie: ${filterType}`);
                tagsSelected[filterType].add(filterValue);
                console.log('Tags sélectionnés:', tagsSelected);
                filterAllRecipes();
                renderAllFiltersOptions();
                // Récupérer la nouvelle référence du bouton après le rendu
                const buttonToChange = dropdown.querySelector(`[data-filter-value="${filterValue}"]`);
                if (buttonToChange) {
                    // Ajouter la classe active
                    buttonToChange.classList.add('active');
                    buttonToChange.disabled = true;
                }
            }
        });
    });
}

export function initFiltersManager() {
    renderAllFiltersOptions();
    attachFiltersOptionsListeners();
    attachFilterInputListeners();
    attachTagsRemovalListener();
}