# Cabiclair — référence fidèle

## Périmètre et provenance

Import public en lecture seule de `https://github.com/corentinlehay/Cabiclair`, branche `main`, figé au commit `adfe33fb1d0c2c669b8954d1aeea8ba4a989f9ff`. Le contrôle public de `main` a retrouvé ce commit le 7 décembre 2026.

Les six fichiers originaux sont conservés sans modification dans `source/`. Le site reste du HTML avec CSS et JavaScript intégrés ; aucune conversion React ni refonte. Le serveur d’aperçu copie et sert ces fichiers sans injection de script. `src/` est uniquement le squelette inutilisé de l’environnement.

| Fichier | Octets | SHA-256 |
|---|---:|---|
| index.html | 108846 | feb60a9cd4add3acdb4f900213b37f52b6f7b2be60a0d1909287373bdae46606 |
| hero-band.jpg | 70815 | 1e75490e5abade760f29b6561660794b317ae5e4e240797a2a4640ad491dc772 |
| hero-band.mp4 | 1922043 | ca657f974306663cb4b8b9c122ae5393d69860032c15264feca1653737fd6ac1 |
| og-image.jpg | 66000 | 7e147dbe3b22e5afd9646a5f856ecc3759fc2b711183efa484ae186d9ffeaa90 |
| signature-corentin.png | 39252 | bc83133aed11f716c4ea70f7cde948ebae45c024ce3580f91b271ef7a87a00ed |
| signature.html | 582 | e61682b9c6e7138a5598e69b44623331b69aee3696967d883f153bcd06a94095 |

Chaque empreinte Git blob a aussi été comparée à l’arbre GitHub public. La vidéo est conservée localement mais exclue de l’historique Git pour éviter d’y ajouter un binaire volumineux. Le script `scripts/cabiclair-restore-video.mjs` permet de la récupérer au commit figé et d’en vérifier l’intégrité.

## Comparaison avec les sites publics

- GitHub Pages : HTTP 200 ; HTML strictement identique à `source/index.html`.
- `https://cabiclair.fr/` : HTTP 200 avec curl. Une tentative initiale avec le client Python a reçu HTTP 403 ; la comparaison repose sur la réponse 200 ensuite obtenue.
- Le HTML brut de cabiclair.fr diffère : Cloudflare remplace trois occurrences d’adresses/liens email et injecte son script de décodage.
- Après inversion uniquement de cette protection email, le HTML est strictement identique au dépôt. Aucune autre différence de contenu, CSS ou JavaScript n’a été détectée dans la réponse reçue.
- Les cinq autres fichiers de cabiclair.fr répondent HTTP 200 et sont identiques octet par octet au dépôt.
- Cela établit une équivalence du contenu observé, pas une preuve du commit réellement déployé ni de la chaîne de publication du domaine.

## Vérifications effectuées

Le 7 décembre 2026, Chromium, apparence claire :

- Rendu de référence sur ordinateur et mobile, captures conservées.
- Largeurs 375, 390, 768 et 1440 px : largeur du document égale à la fenêtre ; aucune ancre interne manquante.
- Navigation vers Offres et Réserver : défilement et focus sur la bonne section.
- Ouverture de la FAQ et des mentions légales.
- Vidéo chargée, sans erreur, largeur native 1080 px ; bouton pause fonctionnel.
- Préférence reduced-motion : vidéo en pause, bouton d’animation masqué.
- Bouton copier : retour « Copié » observé ; pas de test d’envoi d’email.
- Portrait chargé après défilement : le chargement différé explique son absence avant d’atteindre la section.
- `signature.html` : HTTP 200.
- Cal.com : script et iframe chargés ; calendrier « Appel découverte Cabiclair », durée 20 minutes et créneaux affichés aux quatre largeurs. Namespace `appeldecouvertecab`, lien `corentinlehay/appeldecouvertecab` conservés. Aucun créneau sélectionné, aucune confirmation.
- Aucune erreur JavaScript ni requête échouée enregistrée pendant cette passe. Les écritures réseau étaient bloquées par précaution ; aucune tentative bloquée observée.
- Vérification TypeScript globale : réussie.
- HTML servi par l’aperçu : même SHA-256 que l’original.
- Captures Replit : avertissement non bloquant « Unrecognized feature: bluetooth » dans Permissions-Policy.

### Liens externes

| Destination | Résultat du contrôle HTTP |
|---|---|
| Au Cœur de Soi | 200, redirection vers `https://www.aucoeurdesoi57.com/` |
| Site du cabinet de Corentin | 200 |
| WhatsApp | 200, redirection vers sa page de composition ; aucun message envoyé |
| Page de réservation Cal.com | 200 |
| Enquête DGCCRF | 403 ; destination non validée, lien préservé sans modification |
| Email | liens `mailto:` exacts conservés ; délivrabilité non testée |

Aucun formulaire HTML, appel `fetch()` ou `XMLHttpRequest` trouvé dans le code propriétaire importé. Cela ne couvre pas les requêtes internes des scripts tiers, notamment Cal.com.

## Contenus préservés

Tous les textes, les liens exacts (y compris le lien Au Cœur de Soi sans slash final dans le HTML), les médias, les mentions légales, la FAQ, le témoignage de Sandrine et la réalisation existante sont inchangés. Aucune affirmation ajoutée.

- Essentiel : 390 €, une page, 1 à 2 semaines.
- Cabinet : 690 €, jusqu’à cinq pages, 1 à 2 semaines ; trois mois de Suivi offerts.
- Délais à compter de la réception des contenus.
- Suivi : 25 €/mois, trois mois minimum puis sans engagement ; petites modifications, surveillance du site et du domaine, réponse sous 72 h.
- Options : page supplémentaire 80 €, email professionnel sur le domaine 60 €, modification à l’unité 45 €.
- Paiement en deux fois sans frais, 50 % à la signature puis solde à la mise en ligne ; la FAQ précise « avant la mise en ligne ». Cette variation de formulation préexistante est préservée.
- Prix nets, TVA non applicable (art. 293 B du CGI), domaine à charge du client.
- Deux séries de retours, prise en main en visio et corrections pendant 30 jours conservées, ainsi que toutes les autres conditions originales.

## Isolation et inconnues

Aucun secret utilisé ; aucune écriture distante, aucun push, aucune PR, aucun changement GitHub Pages, DNS ou domaine, aucune publication. La source et le résultat de copie restent locaux à cet environnement. L’aperçu ajoute uniquement les en-têtes `X-Robots-Tag: noindex, nofollow, noarchive` et `Cache-Control: no-store` : ce n’est pas un contrôle d’accès.

Les coordonnées et Cal.com restent réels pour respecter la référence. Les visiteurs pourraient les utiliser : ne pas confirmer de rendez-vous ni envoyer de message pendant la revue.

Restent inconnus/non audités : configuration DNS complète et registrar, origine exacte et pipeline derrière Cloudflare, paramètres Cloudflare privés, détails des réglages GitHub Pages au-delà du constat fourni par l’utilisateur, configuration du compte Cal.com (agendas, disponibilités, notifications, fuseau et confidentialité), accès email/WhatsApp, délivrabilité, indexation/Search Console, statistiques et paramètres éventuels d’hébergement. Les mentions légales d’origine, dont l’hébergeur et l’affirmation sur les cookies, sont conservées mais ne constituent pas un audit juridique ou des traitements des services tiers.

Les preuves techniques et captures sont dans `generated-artifacts/cabiclair/` (exclues de Git et de la publication). La refonte demandée reste en attente d’une validation explicite de cette référence.
