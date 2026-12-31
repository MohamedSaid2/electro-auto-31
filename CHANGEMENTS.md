# ELECTRO-AUTO 31 — version violette V2 : photo contenue + écritures claires

Corrections demandées par Said le 2026-12-30 : « la largeur de photo
dans l'accueil est grand et les écritures de toutes les pages n'est pas
assez clair ». Base : `electro-auto-31-violet/` (intacte). Seul
`assets/modern.css` a été complété (bloc « CORRECTIONS V2 » en fin de
fichier) ; textes, prix, pages, liens, numéro placeholder,
[À COMPLÉTER] et `assets/devis.js` sont inchangés. Rien publié en ligne.

## Photo de l'accueil et images
- Héros (toutes les pages avec grande photo) : hauteur maîtrisée,
  420 px minimum / 480 px maximum en desktop (au lieu de jusqu'à
  72vh/620 px), rembourrage réduit, image en `object-fit: cover`
  centrée (position 42 %), opacité 0,38 et voile dégradé violet
  renforcé pour que le titre reste lisible par-dessus.
- Mobile : héros 340–400 px maximum, image centrée, titre adapté.
- Autres images de contenu : largeur contenue à 100 % de leur bloc,
  hauteur plafonnée à 300 px desktop / 220 px mobile, `object-fit:
  cover` centrée — aucune image géante ni débordement.

## Écritures plus claires (toutes les pages)
- Texte de base : 18 px desktop / 17,5 px mobile, interligne 1,7,
  graisse 450 minimum ; petits textes remontés (text-sm = 16 px,
  text-xs = 14,4 px), paragraphes et listes aérés.
- Contraste renforcé sur fond violet sombre : texte principal blanc
  `#ffffff`, secondaire lavande clair `#eadfff`, discret `#d9c8f7`,
  accents/prix `#e9d5ff` / `#d8b4fe`. Plus de gris-violet terne.
- Titres plus grands et blancs : H2 jusqu'à 44 px, H3 jusqu'à 26 px,
  titre du héros jusqu'à 54 px avec ombre portée lisible.
- Navigation, barre du haut, pied de page, boutons, tableaux de prix
  (17–18 px, prix en lavande clair gras), formulaires (libellés
  16 px gras quasi blancs, champs 17 px) et devis dynamique
  (lignes 17 px, total 46 px, notes 15,7 px) tous agrandis et
  contrastés.
- Palette violette officielle inchangée (degrés de violet, aucun
  bleu/cyan/orange, WhatsApp vert conservé).

Le reste de ce fichier décrit la version violette précédente et reste
valable, y compris les emplacements du numéro placeholder à remplacer
par Said et les [À COMPLÉTER] (paiement, garantie, mentions légales,
règle de déplacement du devis).

---

# ELECTRO-AUTO 31 — version moderne violette + devis dynamique

## Palette violette (Toulouse, ville violette)

À la demande de Said, la palette bleue/cyan de la version moderne est
remplacée par des degrés de violet, sa couleur officielle. Rien d'autre
n'a changé : mêmes pages, textes, prix, devis dynamique, numéro
placeholder et [À COMPLÉTER]. Version moderne d'origine intacte dans
`electro-auto-31-moderne/`.

Codes couleurs utilisés (`assets/modern.css`) :
- Fond violet-noir : `#0d0618` ; fond secondaire violet nuit : `#170a2b`
- Surfaces/cartes : violet translucide `rgba(168,85,247,.055)` à `.10`
- Bordures lavande : `rgba(192,132,252,.20)`, renforcées `.42`
- Texte principal : `#f5efff` ; texte secondaire lavande grise : `#cdbce8` ;
  texte discret : `#b39ddb`
- Accent violet clair (prix, liens, focus) : `#c084fc`
- Violet profond (dégradés, en-têtes de tableaux `#2e1065` → `#4c1d95`) : `#7c3aed`
- Boutons d'action (« Estimer mon prix », envoi e-mail du devis, bascule
  flottante) : dégradé violet vif `#7c3aed` → `#c026d3`, texte blanc
- Bouton appel flottant : dégradé `#6d28d9` → `#9333ea` ;
  bouton WhatsApp : vert reconnaissable conservé (`#16a34a` → `#22c55e`)
- Halos, ombres colorées, sélection de texte, curseur de distance et
  total du devis : violets (`rgba(168,85,247,…)`, `rgba(147,51,234,…)`)
- Les classes bleues/roses résiduelles (réseaux sociaux) sont neutralisées
  en violet par la feuille de style. Aucune valeur bleue, cyan ou orange
  ne subsiste dans `assets/modern.css` ni dans les styles inline des pages.

Refonte design moderne et devis dynamique, sur la base de la version légale
(`electro-auto-31-ameliore/`). Originaux et version légale intacts.
Rien n'a été publié en ligne.

Contenu, pages, liens internes, prix affichés et fonctionnalités existantes
conservés. Aucun service EGR/FAP/AdBlue/immo off, stage ou éthanol.
Aucun prix, garantie, délai ou donnée légale inventés : les [À COMPLÉTER]
de la version légale sont toujours là.

## Design moderne — `assets/modern.css` (nouveau, chargé sur les 7 pages)

- Palette sombre premium violette : fond violet-noir/violet nuit avec
  halos violets, accent violet clair, dégradé violet vif pour les actions
  principales (voir section « Palette violette » ci-dessus).
- Typographie : Space Grotesk (titres) + Inter (texte), via Google Fonts.
- En-tête sticky verre dépoli, navigation en pastilles, bouton violet vif
  « Estimer mon prix » ajouté dans la navigation desktop et le menu mobile
  (lien vers `contact.html#devis-dynamique`).
- Héros agrandis (jusqu'à 72vh), grands titres, dégradés sur les images.
- Cartes verre dépoli, coins très arrondis, ombres douces, survol avec
  soulèvement et halo violet. Tableaux de tarifs sombres, prix en violet clair.
- Formulaires sombres, focus violet visible, boutons en pilule.
- Boutons flottants plus visibles : bascule et appel violets, WhatsApp vert
  (même mécanisme d'ouverture/fermeture qu'avant).
- Responsive : grilles adaptées, calculateur en une colonne sur mobile,
  menu mobile inchangé dans son fonctionnement, `prefers-reduced-motion`
  respecté. La refonte passe par une feuille de style unique : le contenu
  HTML des pages n'a pas été réécrit, donc rien de fonctionnel n'a été cassé.

## Devis dynamique — `assets/devis.js` (nouveau)

Section « Estimez votre prix en direct » intégrée à `index.html`,
`serrurie.html` et `contact.html` (ancre `#devis-dynamique`), accessible
aussi par le bouton « Estimer mon prix » de la navigation.

Paramètres du client, estimation recalculée à chaque changement :
- Situation : double de clé / perte totale / ouverture / diagnostic / autre.
- Famille de marque : les 10 groupes de la grille de `serrurie.html`
  (Renault/Dacia, Peugeot/Citroën, VW/Audi/Seat, Kia/Hyundai, Mercedes,
  Ford, Toyota, Alfa/Fiat, Opel/Chevrolet, BMW/Mini) + « Autre marque ».
- Type de clé / année (ou type de diagnostic) : variantes et prix repris
  EXACTEMENT des tableaux affichés (doubles 50–200 €, diagnostic 40/50 €).
- Distance de déplacement : curseur 0–80 km avec valeur affichée.
- Coordonnées : nom, téléphone, véhicule (obligatoires pour envoyer),
  précisions libres.

Affichage en direct : détail prestation + déplacement, total estimé en
grand, mention « estimation indicative, prix définitif confirmé avant
intervention ». Les cas « Sur demande / Sur devis » de la grille actuelle
(perte totale hors Kia/Hyundai à 200 €, ouverture, autre demande,
diagnostic autre, autre marque) affichent « Sur devis » au lieu d'un prix
inventé.

Envoi de la demande : boutons WhatsApp et e-mail qui ouvrent un message
pré-rempli avec le récapitulatif complet (coordonnées, véhicule, situation,
prestation, distance, estimation). Validation des champs obligatoires et
du format de téléphone, avec messages d'erreur clairs. Le formulaire de
contact existant est conservé tel quel à côté du calculateur.

### Déplacement : choix honnête, à ajuster par Said

Aucun tarif de déplacement n'était affiché sur le site. Par défaut, le
calculateur affiche donc le déplacement « À confirmer (X km) » et le total
est hors déplacement — aucun montant inventé présenté comme tarif de Said.
Quand la règle sera fixée, il suffit de remplir deux valeurs en haut de
`assets/devis.js` :

```js
deplacement: { kmInclus: 15, prixParKm: 1 }  // exemple : 15 km inclus, puis 1 €/km
```

Le calculateur appliquera alors la règle automatiquement (déplacement
« Inclus » ou montant ajouté au total). Toute la grille de prix est
centralisée dans l'objet `CONFIG` en haut du même fichier, commenté en
français : si un prix change sur les pages, le changer aussi dans CONFIG.

## Numéro placeholder à remplacer par Said (06 00 00 00 00)

Laissé tel quel partout, comme demandé. Par page : barre du haut
(`tel:0600000000`), pied de page, bouton flottant appel
(`tel:+33600000000`), bouton flottant WhatsApp (`wa.me/33600000000`),
plus la mention dans les mentions légales et le numéro WhatsApp du
calculateur (`assets/devis.js`, objet CONFIG).

Lignes exactes : apropos.html 35, 144, 203, 211 ; contact.html 35, 255,
313, 321 ; diagnostic.html 35, 205, 263, 271 ; index.html 35, 294, 352,
360 ; mentions-legales.html 35, 90, 137, 196, 204 ; programmation.html
35, 176, 228, 236 ; serrurie.html 35, 423, 481, 489 ; assets/devis.js
30-31 (commentaire + CONFIG.whatsapp).

Astuce : remplacer globalement, dans tout le dossier, `0600000000` par le
numéro national sans espaces, `33600000000` par le numéro international
sans +, et les textes `06 00 00 00 00` / `+33 6 00 00 00 00` par le numéro
formaté. Le calculateur suivra automatiquement (il utilise 33600000000).

## Reste à compléter / ajuster par Said

- Vrai numéro de téléphone (emplacements ci-dessus).
- Règle de déplacement dans `assets/devis.js` (km inclus + prix par km),
  si tu veux qu'elle entre dans le total estimé.
- Moyens de paiement et garantie dans « Nos engagements »
  (index, serrurie, diagnostic, contact).
- Mentions légales : nom/raison sociale, statut, SIRET, adresse,
  directeur de publication, hébergeur, domaine, données personnelles, cookies.
- Formulaire de contact classique : il affiche toujours seulement une
  alerte (mécanisme d'origine conservé). Le calculateur, lui, envoie via
  WhatsApp/e-mail pré-remplis. Brancher un vrai envoi de formulaire quand
  le site sera sur le domaine définitif.
- Hébergement sur le domaine propre (electro-auto31.fr) au lieu de github.io.

## Vérifications effectuées

- Logique du calculateur testée par exécution Node de `assets/devis.js` :
  double Renault avant 2020 = 120 € ; clé simple = 50 € ; perte totale
  Renault = sur devis ; perte totale Kia/Hyundai = 200 € ; diagnostic
  général = 40 € ; diagnostic autre et ouverture = sur devis ; double
  BMW CAS 4/FEM = 200 € ; avec une règle de déplacement simulée
  (15 km inclus, 1 €/km), 120 € à 40 km donne 25 € de déplacement,
  total 145 € ; récapitulatif WhatsApp/e-mail généré correctement.
- Grep services illégaux tarifés et faux avis : aucun résultat.
- Liens internes et assets : aucun lien cassé, aucun id dupliqué,
  tous les ids utilisés par le calculateur présents sur les 3 pages.
- HTML parsé sans erreur sur les 7 pages ; media queries responsive
  présentes (1023px, 767px, reduced-motion).
- Rendu visuel non vérifié dans un navigateur (pas d'outil de rendu
  local dans cet environnement) : à contrôler par Said avant publication,
  notamment sur mobile.
- Rien n'a été publié en ligne.

## V3 — Design clair, textes en noir (demande de Said, 30/12/2026)
Said : « Non moi je veux les texts en noir ». Le corps des pages est donc clair et lisible :
- Fond blanc / lavande très clair (#ffffff / #f4efff / #faf8ff), texte principal noir (#14101c), secondaire #2e2440, titres noir-violet (#1a0533).
- Accents et boutons violets (Toulouse ville violette), prix en violet foncé (#5b21b6) sur fond clair.
- Cartes blanches, bordures violettes douces, ombres légères ; tableaux blancs, lignes lavande alternées, en-têtes violet foncé texte blanc.
- Formulaires fond blanc, texte saisi noir, libellés noirs ; devis dynamique clair, total violet foncé.
- En-tête, barre du haut, pied de page et héros (photo contenue v2 + voile sombre) : violet foncé, texte blanc lisible.
- Cause du bug précédent : sections héritées bg-white/bg-gray-50 restées claires avec texte blanc/lavande du design sombre. Le bloc « CORRECTIONS V3 » en fin de assets/modern.css force le design clair avec !important sur toutes les sections/cartes/tableaux/champs des 7 pages, et convertit tout text-white des sections claires en noir (sauf boutons/en-têtes violets).
- Lien CSS versionné assets/modern.css?v=3 sur les 7 pages pour éviter un ancien cache.
- Contrastes calculés : texte noir/blanc 18,7:1 ; noir/lavande 16,6:1 ; prix violet foncé/blanc 9,0:1 ; blanc/bouton violet 7,1:1 ; blanc/header 16,9:1.
- Inchangés : textes, prix, devis dynamique (assets/devis.js identique v2), numéro placeholder 06 00 00 00 00 à remplacer par Said (4 emplacements/page + mentions légales + CONFIG.whatsapp dans devis.js, remplacement global 0600000000 / 33600000000), [À COMPLÉTER] paiement/garantie/mentions légales, aucun service illégal.

## V4 — Photos réduites (demande de Said, 30/12/2026)
Said a validé le reste (« c'est tres bien » / « pour les autres parties sont tres biens ») et demandé uniquement de réduire les tailles des photos. Bloc « CORRECTIONS V4 » ajouté en fin de `assets/modern.css`, lien CSS versionné `assets/modern.css?v=4` sur les 7 pages.
- Héros de toutes les pages (accueil, serrurerie, diagnostic, programmation) : hauteur 280 px desktop (260 min / 300 max, au lieu de 420–480 px) et 220 px mobile (200 min / 240 max, au lieu de 340–400 px). Photo `object-fit: cover` centrée, voile violet conservé, titre centré et proportionné (max ~44 px desktop / ~33 px mobile), toujours parfaitement lisible.
- Autres photos (cartes services/diagnostic/programmation/serrurerie, photo atelier accueil, grande image clé automobile, photo latérale À propos) : plafonnées à 200 px de haut desktop / 160 px mobile (photo À propos 200–240 px desktop, 160–180 px mobile), largeur contenue, coins arrondis conservés, aucun débordement.
- Inchangés : design clair textes en noir, palette violette, textes, prix, devis dynamique (`assets/devis.js` identique à la v3), numéro placeholder 06 00 00 00 00 à remplacer par Said (emplacements listés plus haut), [À COMPLÉTER] paiement/garantie/mentions légales, aucun service illégal, aucune couleur bleue/cyan/orange.

## V5 — En-tête sans débordement (demande de Said, 30/12/2026)
Said, capture à l'appui sur contact.html : « tu vois contact comment il est très décalé au niveau de la partie contact » — navigation débordant à droite, bouton CONTACT collé au bord, barre du haut touchant le bord droit. Bloc « CORRECTIONS V5 » ajouté en fin de `assets/modern.css`, lien CSS versionné `assets/modern.css?v=5` sur les 7 pages.
- Cause : les règles V2 imposaient 0,85 rem (13,6 px) à tous les liens du menu, écrasant les 11–12 px prévus par les classes d'origine. Avec 6 libellés longs en majuscules + le bouton « Estimer mon prix » (visible dès 1280 px) + le logo, le total dépassait le conteneur plafonné à 1280 px : débordement horizontal à toutes les largeurs desktop.
- Correction : liens de navigation à 0,70 rem (11,2 px, 0,75 rem dès 1440 px), rembourrages et écarts resserrés (marges space-x d'origine annulées au profit du gap flex), logo légèrement compacté (icône 40 px, nom 1,05 rem), conteneurs en-tête et barre du haut centrés à 90 rem (1440 px) max avec 1,5 rem de marge latérale de chaque côté, `box-sizing: border-box` partout et `overflow-x: hidden/clip` en filet de sécurité.
- En dessous de 1280 px (tablette et mobile), la navigation complète ne tient pas proprement : menu burger avec tous les liens + « Estimer mon prix », comme sur mobile. À partir de 1280 px, logo + 6 liens + bouton prix tiennent entièrement dans le conteneur, CONTACT et « Urgence » avec une marge propre à droite.
- Audit des largeurs (estimation caractères Inter gras majuscules) : à 1280 px, conteneur utile ~1217 px, total logo + navigation + bouton prix ~1157 px (marge ~60 px) ; à 1440 px, conteneur utile ~1377 px, total ~1256 px (marge ~121 px) ; à 1920 px, conteneur plafonné à 1440 px, utile 1392 px, même total (marge ~136 px).
- Inchangés : photos réduites v4, design clair textes en noir, palette violette, textes, prix, devis dynamique (`assets/devis.js` identique à la v4), numéro placeholder 06 00 00 00 00 à remplacer par Said (emplacements listés plus haut), [À COMPLÉTER] paiement/garantie/mentions légales, aucun service illégal, aucune couleur bleue/cyan/orange.
