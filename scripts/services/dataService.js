let recipesCache;
export const getData = async () => {
    if (!recipesCache) {
        const response = await fetch('data/recipes.json');
        recipesCache = await response.json();
    }
    return recipesCache;
};
