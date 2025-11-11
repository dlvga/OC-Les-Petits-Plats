# Les Petits Plats – moteur de recherche Front-End

Projet freelance (septembre 2025) pour l’entreprise **Les Petits Plats**. Mission : livrer une interface de recherche ultra-fluide sur un dataset côté front (50 recettes JSON + 50 images) en respectant les cas d’utilisation #03, les règles de gestion et les directives Sandra/Jean-Baptiste.

---

## 🔎 État actuel du projet
- **Recherche principale** : déclenchée à ≥3 caractères, inspecte titre/description/ingrédients et affiche un message scénarisé quand aucun résultat ne correspond (« Aucune recette ne contient “XXX”, vous pouvez chercher… » – scénario A1 respecté).
- **Filtres avancés** : tags ingrédients/appareils/ustensiles avec intersection stricte, listes mises à jour d’après l’état filtré. Suppression de tag réapplique instantanément les filtres.
- **Performances** :
  - `dataService` + `initializeRecipesStore` cachent les 50 recettes en mémoire pour éviter les fetch répétés.
  - Rendu des cartes via `DocumentFragment`, DOM minimal.
  - JsBen (Chrome) : boucle `for` **391 375 ops/s**, `filter` **386 193 ops/s** (écart ≈ 1,3 % ⇒ ~0,000034 ms). Décision confirmée dans `Doc/Fiche_investigation_recherche_recettes.pdf`.
- **Sécurité** : sanitisation des entrées (`sanitizeInput`), pas de librairie JS tierce.
- **Points de vigilance** : pas de tests automatisés.

---

## 🎯 Objectifs fonctionnels
- UI conforme Figma + validateur W3C.
- Recherche globale instantanée + filtres tags (scénarios nominal + A1+A2+A3).
- Message “0 recette” contextualisé.
- Documentation complète à remettre au futur Back-End (fiches, algorigrammes).

---

## 🧱 Architecture
```
.
├── index.html                     # Structure principale + inclusion Bootstrap
├── styles/main.css                # Styles custom (aucun JS externe)
├── data/recipes.json|js           # 50 recettes + images
└── scripts/
    ├── index.js                   # fetch initial + init UI
    ├── services/
    │   ├── dataService.js         # fetch + cache mémoire
    │   └── recipesFilterService.js# search algos + extraction listes
    ├── templates/RecipeCardTemplate.js
    ├── ui/displayRecipes.js       # rendu, compteur, message A1
    ├── ui/filtersManager.js       # interactions input/tags/dropdowns
    └── utils/globalStates.js      # store all/filtered recipes, tags, input
```

### Points clés
- **Green Code** : logique découpée (services, UI, templates).
- **Cache local** : `dataService` et `initializeRecipesStore` stockent le dataset en mémoire (plus de `fetch` à chaque frappe).
- **Rendu optimisé** : `DocumentFragment` + réutilisation du heading, message “zéro résultat” injecté dynamiquement.

---

## 🔍 Algorithmes & benchmarks
| Fonction | Style | Fichier | Rôle |
|----------|-------|---------|------|
| `searchRecipesWithForLoop` | boucle `for...of` | `scripts/services/recipesFilterService.js` | Variante de référence |
| `searchRecipesWithFilter` | `Array.filter` | idem | **Implémentation retenue** |

- **Bench de référence (JsBen, Chrome 129, dataset 50 recettes, mot `coco`)**  
  - `for`: **391 375 ops/s** (meilleur run 397 738)  
  - `filter`: **386 193 ops/s** (meilleur run 396 151)  
  - Écart ≈ 1,3 % ⇒ < 0,1 ms par recherche.  
- Firefox (SpiderMonkey) garde une légère avance pour la boucle, mais l’écart reste marginal.  
- Tous les détails (captures, méthodo, recommandations) sont centralisés dans **`Doc/Fiche_investigation_recherche_recettes.pdf`** + algorigramme (`Doc/algorigram.xml` / `.png`).

---

## 🚀 Lancer le projet
Allez à cette adresse pour visualiser le projet en direct : https://dlvga.github.io/OC-Les-Petits-Plats/
ou
1. Cloner le dépôt puis se placer à la racine :
   ```bash
   git clone https://github.com/dlvga/OC-Les-Petits-Plats.git
   cd OC-Les-Petits-Plats
   ```
2. Ouvrir le dossier dans VS Code et lancer **Live Server** (clic droit sur `index.html` → “Open with Live Server”).  
   - Live Server démarre généralement sur `http://127.0.0.1:5500` (ou le port affiché dans la barre d’état).  
   - Toute modification d’un fichier déclenchera un rechargement automatique.

---

## 📚 Documentation
- **Fiche d’investigation + Algorigramme recherche** :
  - Version finale (PDF ) : `Doc/Fiche_investigation_recherche_recettes.pdf`.

---

## 🧪 Rejouer les tests JsBen
1. Copier le tableau `recipes` (depuis `data/recipes.js`) dans l’onglet **Setup**.
2. Coller `sanitizeInput`, `searchRecipesWithForLoop`, `searchRecipesWithFilter`.
3. Définir un mot-clé (`const keyword = 'coco';`) et deux code blocks :
   ```js
   searchRecipesWithForLoop(keyword, recipes);
   searchRecipesWithFilter(keyword, recipes);
   ```
4. Lancer plusieurs runs (Chrome + Firefox), relever moyenne/écart, archiver dans la fiche PDF.

---

## ✅ Bonnes pratiques observées
- HTML/CSS validé W3C, maquette Figma respectée (Bootstrap 5 + styles custom).
- Recherche principale + filtres tournent sans dépendances externes (hors CSS framework).
- `sanitizeInput` pour limiter les injections.
- Green Code avec fonctions réutilisables.

---

## 🔮 Améliorations suggérés
1. **Debounce** sur la recherche principale (ex. 250 ms) pour limiter les recalculs.
2. **Tests automatisés** (Jest).
