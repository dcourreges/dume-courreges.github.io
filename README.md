# Portfolio
Site statique multipage (HTML/CSS/JS), sans build, chemins relatifs → compatible sous-chemin GitHub Pages.
**Local :** `python -m http.server 8000` dans ce dossier, puis http://localhost:8000
**GitHub Pages :** pousser le contenu du dossier sur un dépôt, Settings → Pages → Deploy from branch → `main` / root.
**Langues :** FR (défaut), EN, CO. Les textes sont dans le dossier `lang/` (`fr.js`, `en.js`, `co.js`) : même clé dans les 3 fichiers, chaque élément traduisible porte `data-i18n="clé"`. Faire relire le corse par un locuteur.
**À remplacer :** `[PRÉNOM NOM]`, `you@example.com`, liens GitHub/LinkedIn, projets de démo (copier `projects/project-example.html`, ajouter une ligne dans `projects.html` et une carte dans `index.html`), textes About/Studio, visuels (`assets/images`).
