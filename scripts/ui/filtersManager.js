import {
    getAppliancesList, getCurrentSearchTerm,
    getIngredientsList,
    getUstensilsList,
    setCurrentSearchTerm,
    setRecipesList,
    tagsSelected
} from "../utils/globalStates.js";
import {filterRecipesByTags, searchRecipesWithFilter} from "../services/recipesFilterService.js";
import {displayRecipes} from "./displayRecipes.js";
import {recipesGrid} from "../index.js";
import {getData} from "../services/dataService.js";

// ============================================
// DOM ELEMENTS
// ============================================

const globalInputSearch = document.querySelector('#searchInput');
const tagsContainer = document.querySelector('#activeTags');

const filtersInputs = {
    ingredients: document.querySelector('[data-filter="ingredients"]'),
    appliances:  document.querySelector('[data-filter="appliances"]'),
    ustensils:   document.querySelector('[data-filter="ustensils"]'),
};

const filtersDropdowns = {
    ingredients: document.querySelector('[data-list="ingredients"]'),
    appliances:  document.querySelector('[data-list="appliances"]'),
    ustensils:   document.querySelector('[data-list="ustensils"]'),
};

// ============================================
// CORE FUNCTIONS - FILTERING & DISPLAY
// ============================================

/**
 * Apply all active filters and display the filtered recipes
 */
export async function applyAllFiltersAndDisplayRecipes(searchTerm = '', selectedTags = tagsSelected) {
    let recipes = await getData();

    if (searchTerm && searchTerm.length > 2) {
        recipes = searchRecipesWithFilter(searchTerm, recipes);
    }

    recipes = filterRecipesByTags(recipes, selectedTags);

    setRecipesList(recipes);
    displayRecipes(recipes, recipesGrid, searchTerm);
    return recipes;
}

// ============================================
// RENDERING FUNCTIONS - DROPDOWNS & TAGS
// ============================================

/**
 * Render filter options for a specific dropdown
 */
function renderFiltersOptions(dropDownContainer, filterType) {
    dropDownContainer.innerHTML = '';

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

    const htmlFragments = [];

    itemsList.sort().forEach(item => {
        const isSelected = tagsSelected[filterType].has(item);
        const selectedClass = isSelected ? 'selected' : '';

        const tagItem = `<li class="list-group-item filterOption ${selectedClass}"
        role="option"
        tabindex="0"
        data-filter-value="${item}">
        ${item}
    </li>`;

        htmlFragments.push(tagItem);
    });

    dropDownContainer.innerHTML = htmlFragments.join('');
}

/**
 * Render all filter dropdowns options
 */
export function renderAllFiltersDropdownsOptions() {
    renderFiltersOptions(filtersDropdowns.ingredients, 'ingredients');
    renderFiltersOptions(filtersDropdowns.appliances, 'appliances');
    renderFiltersOptions(filtersDropdowns.ustensils, 'ustensils');
}

/**
 * Render a single filter tag
 */
function renderFilterTag(filterType, filterValue) {
    if (!tagsSelected[filterType].has(filterValue)) {
        tagsContainer.innerHTML += `<span class="badge text-bg-secondary d-inline-flex align-items-center gap-2" data-tag="${filterType}" data-value="${encodeURIComponent(filterValue)}">
            ${filterValue}
            <button class="p-0 ms-1 small-close-btn" title="Retirer" data-action="remove-tag" data-filter-type="${filterType}" data-filter-value="${encodeURIComponent(filterValue)}">&times;</button>
        </span>`;
    }
}

// ============================================
// EVENT LISTENERS - GLOBAL SEARCH
// ============================================

/**
 * Attach listener to global search input
 */
function attachGlobalSearchFilterListener() {
    globalInputSearch.addEventListener('input', async (e) => {
        setCurrentSearchTerm(e.target.value);
        await applyAllFiltersAndDisplayRecipes(getCurrentSearchTerm());
        renderAllFiltersDropdownsOptions();
    });
}

// ============================================
// EVENT LISTENERS - DROPDOWNS BEHAVIOR
// ============================================

/**
 * Attach listeners to dropdown toggle (open/close)
 */
function attachDropdownsToggleListeners() {
    document.querySelectorAll(".custom-dropdown").forEach((dropdown) => {
        const header = dropdown.querySelector(".dropdown-header");
        const body = dropdown.querySelector(".dropdown-body");

        // Toggle dropdown
        header.addEventListener("click", () => {
            const expanded = header.getAttribute("aria-expanded") === "true";

            // Close other dropdowns
            document.querySelectorAll(".custom-dropdown").forEach((otherDropdown) => {
                if (otherDropdown !== dropdown) {
                    const otherHeader = otherDropdown.querySelector(".dropdown-header");
                    const otherBody = otherDropdown.querySelector(".dropdown-body");
                    otherHeader.setAttribute("aria-expanded", "false");
                    otherBody.classList.add("d-none");
                }
            });

            // Toggle current dropdown
            header.setAttribute("aria-expanded", !expanded);
            body.classList.toggle("d-none");
        });

        // Close dropdown on outside click
        document.addEventListener("click", (e) => {
            if (!dropdown.contains(e.target)) {
                header.setAttribute("aria-expanded", "false");
                body.classList.add("d-none");
            }
        });
    });
}

// ============================================
// EVENT LISTENERS - FILTER INPUTS (SEARCH WITHIN DROPDOWNS)
// ============================================

/**
 * Attach listeners to filter inputs inside dropdowns
 */
function attachFilterInputListeners() {
    Object.entries(filtersInputs).forEach(([filterType, filterInput]) => {
        const clearBtn = filterInput.closest('.input-group').querySelector('[aria-label="Effacer"]');

        // Filter options as user types
        filterInput.addEventListener("input", (event) => {
            const inputValue = event.target.value.toLowerCase();
            const dropdown = filtersDropdowns[filterType];
            const options = dropdown.querySelectorAll(".filterOption");

            // Show/hide clear button
            clearBtn.classList.toggle("d-none", !inputValue.length);

            // Filter options
            options.forEach(option => {
                const optionText = option.textContent.toLowerCase();
                if (optionText.includes(inputValue)) {
                    option.style.display = "";
                } else {
                    option.style.display = "none";
                }
            });
        });

        // Clear button functionality
        clearBtn.addEventListener("click", () => {
            filterInput.value = "";
            clearBtn.classList.add("d-none");

            // Show all options again
            const dropdown = filtersDropdowns[filterType];
            const options = dropdown.querySelectorAll(".filterOption");
            options.forEach(option => {
                option.style.display = "";
            });

            filterInput.focus();
        });
    });
}

// ============================================
// EVENT LISTENERS - FILTER OPTIONS SELECTION
// ============================================

/**
 * Attach listeners to filter options (clicking to select)
 */
function attachFiltersOptionsListeners() {
    Object.entries(filtersDropdowns).forEach(([filterType, dropdown]) => {
        dropdown.addEventListener("click", async (e) => {
            if (e.target.closest('.filterOption')) {
                const listItem = e.target.closest('.filterOption');
                const filterValue = listItem.textContent.trim();

                // If already selected, do nothing
                if (tagsSelected[filterType].has(filterValue)) {
                    return;
                }

                // Add tag
                renderFilterTag(filterType, filterValue);
                tagsSelected[filterType].add(filterValue);

                // Apply filters
                await applyAllFiltersAndDisplayRecipes(getCurrentSearchTerm());
                renderAllFiltersDropdownsOptions();
            }
        });
    });
}

// ============================================
// EVENT LISTENERS - TAGS REMOVAL
// ============================================

/**
 * Attach listener to remove tags
 */
function attachTagsRemovalListener() {
    tagsContainer.addEventListener('click', async (e) => {
        if (e.target.closest('[data-action="remove-tag"]')) {
            const button = e.target.closest('[data-action="remove-tag"]');
            const tagFilterType = button.dataset.filterType;
            const tagFilterValue = decodeURIComponent(button.dataset.filterValue);

            // Remove tag from selection
            tagsSelected[tagFilterType].delete(tagFilterValue);

            // Remove from DOM
            button.closest('.badge').remove();

            // Reapply filters and update options
            await applyAllFiltersAndDisplayRecipes(getCurrentSearchTerm());
            renderAllFiltersDropdownsOptions();
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the filters manager
 */
export async function initFiltersManager() {
    // Render initial options
    renderAllFiltersDropdownsOptions();

    // Attach all event listeners
    attachGlobalSearchFilterListener();
    attachDropdownsToggleListeners();
    attachFilterInputListeners();
    attachFiltersOptionsListeners();
    attachTagsRemovalListener();
}
