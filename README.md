# Cabiclair · le cabinet de lumière

Site de Cabiclair (cabiclair.fr) : sites internet pour praticiens bien-être.
Le parcours se lit comme une visite : l'entrée, la salle d'attente, le bureau, la journée, la galerie, le seuil.

## Travailler sur le site

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # produit le dossier dist/
npm run preview  # sert dist/ pour vérifier
```

## Organisation

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le contenu de la page : textes, liens, données structurées. Rien n'est écrit par le JavaScript. |
| `src/style.css` | Palette plâtre, travertin, terre cuite, sauge ; Bodoni Moda et Instrument Sans. |
| `src/main.js` | Défilement des salles, cartels, plan, démonstration, agenda Cal.com chargé à la demande. |
| `src/scene.js` | La scène 3D (Three.js). Chargée seulement à la première interaction. |
| `public/img/` | Les affiches : images fixes de la scène, affichées avant la 3D et à sa place si besoin. |
| `public/tex/` | Textures précalculées (plâtre, gravures, cartes de normales). |
| `public/fonts/` | Polices hébergées sur le site (licence OFL). |
| `public/_headers` | Durées de cache pour Cloudflare. |
| `tools/` | Outils de développement, non publiés : rendu des affiches. |

## Performance : les règles à garder

- La 3D ne se charge jamais avant une interaction (défilement, souris, clavier, toucher). Ce que Lighthouse mesure, c'est la page avec l'affiche.
- L'affiche et la 3D ont exactement le même cadrage : si une caméra change dans `src/scene.js`, régénérer les affiches avec `python tools/affiches.py` (serveur de dev lancé sur le port 5179).
- Trois niveaux de rendu (`TIERS` dans `src/scene.js`) : ordinateur avec occlusion ambiante, téléphone sans, appareil modeste en définition réduite. Si les images tombent sous 20 par seconde, le rendu s'allège tout seul.
- Avec « réduire les animations » activé, ou en mode économie de données, la 3D ne se charge pas : les deux affiches suffisent.

Mesures Lighthouse de la version de test (serveur local compressé) : téléphone 99 / 100 / 100 / 100, ordinateur 100 / 100 / 100 / 100.

## Mise en ligne

Le site est maintenant construit par Vite : sur Cloudflare, la commande de build devient `npm run build` et le dossier publié `dist`.
Ce réglage n'est à changer qu'au moment de la mise en ligne, validée par Corentin.
