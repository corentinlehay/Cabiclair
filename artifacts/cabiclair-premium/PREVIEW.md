# Cabiclair — refonte premium à valider

## Isolation

Cet aperçu séparé est servi sous `/cabiclair-premium/`. La référence approuvée reste à `/`, sans modification de ses six fichiers : leurs empreintes SHA-256 ont été recomparées au manifeste initial après la construction.

Aucune écriture GitHub, PR, modification de GitHub Pages, DNS, domaine ou publication. Aucun secret ni base de données ajouté.

## Périmètre livré

Les dix sections demandées sont présentes : hero, expérience, démo, offres, cinq étapes, réalisation réelle, témoignage existant, fondateur, FAQ et contact.

- Palette choisie « Argile et charbon » : charbon chaud `#211D1D`, surface `#36302F`, ivoire rosé `#F3ECE4` et terre cuite poudrée `#C69283`. Accent réservé aux boutons et détails ; grandes typographies sans-serif inchangées.
- Sculpture Three.js/R3F « L’Équilibre », choisie sur le tableau : trois galets de céramique se rapprochent au défilement. Bouton pause, limite de résolution, arrêt du rendu hors écran/onglet masqué, comportement adapté à reduced-motion et repli SVG assorti.
- Repli statique SVG si WebGL est indisponible, si le contexte est perdu ou si le chargement échoue.
- Démo fictive avec quatre pages, affichage ordinateur/téléphone, choix local d’un jour et d’un créneau, confirmation de simulation et remise à zéro. Pas de formulaire de données personnelles ni appel réseau dans cette démo.
- Tarifs, inclusions, conditions et options d’origine conservés. Seul le témoignage de Sandrine est utilisé.
- Capture réelle du site Au Coeur de Soi et portrait original de Corentin.
- Contact par email, copie de l’adresse, téléphone et WhatsApp ; calendrier Cal.com réel chargé seulement sur demande et lien externe de repli.
- Textes légaux d’origine conservés. Ils décrivent le site source ; ce travail ne constitue pas une nouvelle validation juridique de l’aperçu.
- Métadonnée noindex/nofollow : elle ne constitue pas une protection par mot de passe.

## Vérifications observées

Le 7 décembre 2026, Chromium avec fenêtres de 375, 390, 768 et 1440 px :

- Aucun débordement horizontal, aucune ancre interne manquante.
- Navigation vers les offres confirmée après la fin du défilement animé. Le contrôle initial prenait la mesure trop tôt ; le contrôle ciblé l’a corrigé.
- Menu mobile, bascule de la démo, pages Séances/Tarifs/Réserver, choix jour/heure, confirmation fictive et remise à zéro fonctionnels.
- Aucune requête réseau déclenchée par la simulation de confirmation.
- Toutes les images chargées.
- FAQ, mentions légales et témoignage complet ouvrables.
- 63 blocs de texte factuel d’origine comparés au texte rendu : aucune omission dans ce périmètre (offres, méthode, FAQ, mentions légales, fondateur, témoignage et réalisation).
- Calendrier Cal.com absent au chargement initial, puis iframe et créneaux réels affichés après « Afficher le calendrier ». Aucun créneau réel sélectionné ou confirmé.
- Pause de sculpture, reduced-motion et repli sans WebGL contrôlés ; avec WebGL désactivé, titre visible et aucun canvas monté.
- Copie de l’email : retour « Adresse email copiée » observé.
- Aucun message envoyé ni réservation réelle créée. Les écritures réseau étaient bloquées durant la passe de contrôle et aucune tentative n’a été enregistrée.
- Vérification TypeScript réussie après les corrections. Construction Vite réussie avant les dernières corrections localisées de copie et de gestion de visibilité 3D.
- Une requête de bannière de développement renvoyait 404 ; sa dépendance d’aperçu a été retirée. Le contrôle ciblé suivant n’a relevé ni réponse HTTP d’erreur ni erreur JavaScript.

Les contrôles portent sur Chromium et des formats de fenêtre, pas sur un appareil iOS/Safari réel. Aucun score de performance mobile ni audit d’accessibilité exhaustif n’est revendiqué. Le module 3D séparé représente environ 250 Ko compressés lors de la construction observée ; Vite signale sa taille. Les avertissements du navigateur de capture concernent le WebGL logiciel et la dépréciation de THREE.Clock.

Les captures et résultats détaillés sont conservés dans `generated-artifacts/cabiclair-premium/` et ne sont pas inclus dans l’historique Git.

## Attention pendant la revue

La simulation praticien est fictive. En revanche, les coordonnées de contact et le calendrier de Corentin sont réels : ne pas confirmer de rendez-vous ni envoyer de message pour les tester.

La référence et le site public ne sont pas remplacés. Attendre la validation de cette refonte ; toute publication reste une décision distincte.
