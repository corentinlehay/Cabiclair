---
name: Périmètre Cabiclair
description: Limites d’autorisation pour la copie de référence et la future refonte.
---

La copie fidèle a été explicitement validée. L’utilisateur a ensuite choisi « Lancer la refonte ». La refonte premium est autorisée uniquement dans un aperçu séparé ; conserver la référence validée intacte.

La nouvelle refonte vise un studio digital premium spécialisé dans le bien-être, en conservant les couleurs actuelles et le socle React/Vite. Travailler exclusivement dans l’artefact premium ; chaque phase exige une validation distincte avant de démarrer la suivante.

**Why:** l’utilisateur veut faire évoluer le projet existant, sans repartir de zéro ni mélanger les phases.

**How to apply:** respecter l’ordre architecture, design system, hero/3D, accueil, pages internes, démonstrateurs, optimisation. Présenter fichiers et risques avant intervention ; vérifier le résultat puis attendre validation. Aucun changement de déploiement ou connexion externe sans autorisation.

**Why:** l’utilisateur exige de ne rien modifier au site actuellement en production.

**How to apply:** les commits et push sont désormais autorisés uniquement sur la branche `refonte` du dépôt Cabiclair ; ne jamais modifier `main`, GitHub Pages, DNS, domaine ou publier sans nouvelle autorisation. Ne pas créer de réservation ni envoyer de message pendant les vérifications. Préserver textes, liens, offres et conditions, contenus légaux, FAQ, le seul témoignage existant de Sandrine et la véritable réalisation Au Cœur de Soi. Aucun faux avis, faux portfolio, promesse commerciale ajoutée ou allégation de santé.

Le design validé doit rester exactement identique lors des corrections techniques. La racine de la branche `refonte` doit contenir le build statique classique (`index.html` pré-rendu et `assets/`), sans export single-file. Garder `signature.html`, `signature-corentin.png` et `signature-cabiclair.png` à la racine.

**Why:** l’utilisateur précise que Cloudflare publie les fichiers tels quels, sans lancer de build, et que ces fichiers servent sa signature e-mail.

**How to apply:** livrer les fichiers compilés, différer Three.js jusqu’à visibilité et conserver le dessin fixe pour reduced-motion ou absence de WebGL.

La direction visuelle demandée conserve les grandes typographies sans-serif, la sculpture 3D narrative Three.js/R3F avec repli sans WebGL et les animations sobres respectant reduced-motion et performance mobile. Aucun gradient violet/bleu ni composant SaaS générique.

L’utilisateur a choisi puis explicitement validé la palette « Argile et charbon » : charbon chaud `#211D1D`, surface `#36302F`, ivoire rosé `#F3ECE4`, accent terre cuite poudrée `#C69283`. Garder l’accent discret, réservé aux boutons et détails plutôt qu’aux grandes portions de texte.

L’utilisateur a retenu la sculpture « L’Équilibre » parmi les propositions : trois galets de céramique, charbon, ivoire et argile, qui se rapprochent au défilement.

**Why:** choix explicite de l’utilisateur après comparaison des sculptures sur le tableau.

**How to apply:** conserver cette direction pour l’aperçu premium et ne pas changer la palette déjà validée.

L’utilisateur apprécie beaucoup la présentation ordinateur. Les ajustements demandés sur téléphone concernent la disposition des textes et des boutons.

**Why:** retour explicite de l’utilisateur après consultation sur ordinateur et portable.

**How to apply:** préserver la composition ordinateur appréciée et limiter les corrections de mise en page aux petits écrans.

**Why:** brief explicite de l’utilisateur pour la refonte, autorisée après validation de la référence.

**How to apply:** dix sections : hero éditorial et deux CTA, expérience Cabiclair, véritable démo interactive praticien desktop/mobile explicitement fictive sans vraie réservation, offres, timeline cinq étapes, réalisation Au Cœur de Soi, seul témoignage existant Sandrine, Corentin fondateur et praticien, FAQ, contact Cal.com/email/téléphone/WhatsApp.
