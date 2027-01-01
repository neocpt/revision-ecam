# Journal des mises à jour automatiques

Une entrée par document traité (date, source, pages créées ou modifiées, erreurs trouvées, points incertains).

## 2026-11-10 — AM2 Physique · Systèmes tournants · Ch7 Moment cinétique (D. Courtois)
- Source : Moodle « Systèmes tournants / Ch7 Moment cinétique » synchronisé dans OneDrive (Cours7.pdf daté 03/11/2026, Exos7.pdf = TD7). Copies dans `documents/aem2-physique/ch7-moment-cinetique/`.
- Pages créées : `aem2-physique/ch7-moment-cinetique.html` (fiche mémo, résumé de cours, Q1 à Q8 du cours, TD7 Ex 1 à 5 au format par étapes) ; images des énoncés dans `aem2-physique/ch7-img/`. Entrée ajoutée dans `assets/catalogue.js` (AM2 physique, Ch7).
- Points incertains : (1) Ex 1 : la direction de R (verticale, passant par A) est lue sur la figure ; bras de levier OA·sin α. (2) Ex 5 : le texte « fléau tourne de 2θ = 8,38·10⁻³ rad » est interprété comme θ_eq = 4,19·10⁻³ rad. (3) Ex 3 : frottement négligé (non mentionné). (4) Q8 du cours (barre ABC) : pas de valeurs chiffrées sur la figure, non traité. (5) Pas de corrigé officiel du TD7 : corrections rédigées par nous, signalées comme telles.
- Non fait : Ch8 « Forces centrales » et Ch9 « Rotation des solides » figurent sur Moodle mais ne sont pas encore dans OneDrive (dossier « Systèmes tournants » ne contient que Ch7). À récupérer puis traiter.

## 2026-11-10 — AM2 Physique · Systèmes tournants · Ch8 Mouvement à force centrale (D. Courtois)
- Source : Cours8.pdf et Ch8_Formulaire_coordonnées.pdf (déposés par l'utilisateur depuis Downloads, datés 10/11/2026). Copies dans `documents/aem2-physique/ch8-forces-centrales/`.
- Pages créées : `aem2-physique/ch8-forces-centrales.html` (fiche mémo, résumé de cours, Q1 à Q21 du cours) ; figures recadrées dans `aem2-physique/ch8-img/`. Entrée Ch8 ajoutée dans `assets/catalogue.js`.
- Pas de TD8 fourni : seules les questions du cours sont corrigées.
- Points incertains : Q6 (identification des coniques) lue sur la figure ; Q1 utilise la convention du formulaire (θ depuis Oz). Résultats numériques (Q13, Q16 à Q21) recalculés en Python.
- Ch9 « Rotation des solides » : toujours à récupérer.

## 2026-11-11 — Fiches ALI et filtres RLC (AM2 électronique)
- Source : chapitres AM2 électronique ch1, ch3, ch4, ch5, ch6 (et ch2 pour le contexte).
- Pages créées : aem2-electronique/fiche-ali.html (14 montages : suiveur, inverseur, non inverseur, intégrateur, pseudo-intégrateur, dérivateur, sommateur CNA, comparateur, trigger à seuil E0, trigger non inverseur, trigger inverseur, MVA compact, MVA 2 ALI, oscillateur de Wien) et aem2-electronique/fiche-filtres-rlc.html (9 filtres : RC et RL 1er ordre, RLC série passe-bande/passe-bas/passe-haut, bouchon R + L∥C, pont de Wien).
- Principe : Nom, Montage, Formules masqués, affichage à la demande (boutons par partie et modes Noms seuls / Montages seuls / Formules seules). Style : assets/fiche.css (nouveau fichier, style.css inchangé).
- Schémas dessinés en SVG (même gabarit que ch3). Vérifiés visuellement en local.
- Non inclus : oscillateur à NIC (ch5) et oscillateur sinus-cosinus (ch5), schéma non reconstitué de façon fiable ; dent de scie (générateur de balayage) non incluse.
- Points incertains : les noms de résistances du MVA 2 ALI sont ceux du schéma de la fiche (R1, R2, R3), à vérifier face au TP5a.

## 2026-11-12 — Annales AM2 Physique · DS2 2025-2026 (Ch3-Ch4-Ch5) corrigé
- Source : « Ds2 2025.pdf » (photos de la copie de novembre 2025, 4 pages, envoyé par l'utilisateur). Copie dans `documents/aem2-electronique/annales/2025-2026/ds/DS2_AM2_physique_sujet_photos.pdf` (même dossier que le DS1).
- Page créée : `annales/2025-2026/am2-physique/ds2-annee-derniere.html` (Ex1 oscillateurs 60 pts, Ex2 numérisation d'un créneau 30 pts, Ex3 tourne-disque 30 pts), format par étapes. Énoncés recadrés dans `enonces/ds2-*.jpg`, graphes SVG dans `img/ds2-*.svg`. Liens ajoutés dans `annales/2025-2026/am2-physique/index.html` et le compteur de `annales/index.html`.
- Pas de corrigé officiel : correction rédigée par nous. Question bonus (résistance négative, montage 2) non traitée.
- Points incertains : f0 du Wien lue sur l'oscillogramme (≈ 8 périodes en 0,05 s → 160 Hz → C ≈ 1,0 µF) ; β = R3/R4 du montage 1 lu sur un schéma petit ; légende manuscrite du spectre zoomé (Q7 ex2) illisible, réponse calculée.

## 2026-11-13 — Test de révision AM2 Physique (Ch4 à Ch7), 50 questions
- Source : aucun document nouveau ; contenu tiré des pages existantes `aem2-electronique/ch4..ch6` et `aem2-physique/ch7` (fiches mémo et corrections).
- Page créée : `aem2-physique/test-ch4-7.html` (Q1-12 ch4, Q13-25 ch5, Q26-37 ch6, Q38-50 ch7). Réponses dans des `<details>`, justifications courtes, calculs revérifiés à la main.
- Points incertains : Ch4-Ch6 désignées par la numérotation du cours Moodle « Physique-Chimie AM2 » (Ch1-Ch8) ; la question 22 (Wien) donne R2 ≳ 2R1, sans valeur de composant imposée.
- Non ajouté au catalogue ni à l'accueil.

## 2026-11-14 — AM2 Maths · CM 5 et CM 6 (valeurs propres, réduction) + TD 5 (L. Graissot)
- Source : « Adobe Scan 14 nov. 2026.pdf » (scan de 26 p. envoyé par l'utilisateur : TD5 p.1-2, CM5 p.65-75, CM6 p.77-89, quelques annotations manuscrites de l'étudiant). Copie dans `documents/aem2-mathematiques/ch5-valeurs-propres/TD5-CM5-CM6-valeurs-propres-reduction.pdf`. Aucun corrigé sur Moodle_ECAM (dossier AM2 maths : seul « CM 4 » présent).
- Page créée : `aem2-mathematiques/ch5-valeurs-propres.html` (fiche mémo, cours CM5 + CM6, exemple 11 de chaque CM corrigé, TD5 exercices 1 à 6 par étapes). Énoncés recadrés dans `aem2-mathematiques/ch5-img/td5-ex1..6.png`. Entrée « Ch5 » ajoutée dans `assets/catalogue.js`.
- Pas de corrigé officiel : correction rédigée par nous ; tous les résultats revérifiés avec numpy (P⁻¹AP, A^n, trace, déterminant).
- Points incertains : l'exercice 1 M (3×3) n'est diagonalisable que sur ℂ (valeurs propres 1±i) ; l'énoncé ne précise pas le corps, les deux cas sont donnés. Chapitre 6 traité dans la même page que le chapitre 5 (pas de page séparée).

## 2026-11-16 — AM2 Maths · Ch4 : fiche méthode « domaine et tracé » des courbes paramétrées
- Demande : fiche méthode pour analyser le domaine de définition et tracer une courbe, « pour résoudre tous les cas ». Interprétation retenue : courbes paramétrées du chapitre 4 (la courbe y = f(x) y est traitée comme cas particulier).
- Page créée : `aem2-mathematiques/ch4-fiche-methode-courbes.html` (plan en 7 étapes, tableau des conditions de domaine, parité/périodicité/translation, tableau de variations conjoint, classification des points singuliers par DL, branches infinies en tableau de cas, check-list). Exemples A (domaine en 3 intervalles), B (hyperbole, symétrie + asymptotes + point limite), C (cycloïde, translation + rebroussement), D (point double) ; 3 exercices avec correction repliée.
- Figures SVG : hyperbole et cycloïde, tracées avec numpy (texte ≥ 19 dans le viewBox).
- Vérifié avec sympy : dérivées, asymptotes, équation cartésienne (x² − x − y² = 0 pour B ; x² + y² − y = 0 pour l'exercice 2 ; x² − y² = 4 pour l'exercice 3), points multiples de D.
- Lien ajouté dans le chapitre 4 (chapô) et entrée « Fiche » dans `assets/catalogue.js`.
- Points incertains : les exemples ne viennent pas du polycopié (écrits pour la fiche) ; la définition des points singuliers suit le plan du cours ch4 (§1.5-1.6) et la mémo ; à relire si le prof utilise une autre convention pour p et q.

## 2026-11-23 — TD6 maths, CM7 + TD7 maths, TD8 physique (AM2)
- Sources (Downloads, scans/photos) : `td 6 maths.pdf`, `cm + TD 7.pdf` (19 p.), `td 8 physique.pdf` (photos).
- Demande de l'utilisateur : les PDF sont de très mauvaise qualité, les retaper en Word « comme le doc de base » et les ranger dans les documents annexes.
  Faits : `documents/aem2-mathematiques/ch6-td6-reduction/TD6-reduction-endomorphismes.{docx,pdf}`, `documents/aem2-mathematiques/ch7-systemes-differentiels/CM7-TD7-systemes-differentiels.{docx,pdf}`, `documents/aem2-physique/ch8-forces-centrales/TD8-forces-centrales.{docx,pdf}` (équations Word natives via pandoc, PDF via Word ; outil réutilisable : `revision-notes/outils-docx/convert.py`). Les figures du TD8 sont redessinées en schémas (`aem2-physique/td8-img/`).
- Pages : `aem2-mathematiques/ch6-td6-reduction.html` (7 exos), `aem2-mathematiques/ch7-systemes-differentiels.html` (fiche mémo, cours, exemples 3, 4, 6, 9, 12, 13, 15, 16 corrigés, TD7 exos 1-3), `aem2-physique/ch8-forces-centrales.html (section TD8)` (6 exos). Entrées TD6, Ch7, TD8 dans `catalogue.js`.
- Calculs maths vérifiés avec sympy (chaque solution réinjectée dans le système). Physique : valeurs numériques recalculées (a = 1,5e-15 m et 2,5e-18 m ; rmin Rutherford 4,1e-14 m et 2,7e-14 m ; h géostationnaire 3,6e4 km ; vlib 11 km/s ; Rs soleil 3 km ; rmin astéroïde 7,2e7 m).
- Points d'incertitude : correction maison (pas de corrigé officiel) ; figures du TD8 redessinées, pas recopiées.

## 2026-11-23 — Réorganisation Ch5 / Ch6 maths AM2
- Demande : le CM6 était dans les documents du Ch5 ; le Ch6 doit contenir le TD6 et le CM6 en documents donnés, et s'appeler « Ch6 ».
- Scan de 26 p. coupé en `ch5-valeurs-propres/TD5-CM5-valeurs-propres.pdf` (p.1-13) et `ch6-reduction-endomorphismes/CM6-reduction-endomorphismes.pdf` (p.14-26) ; ancien PDF combiné supprimé.
- Ch5 = CM5 + TD5 seulement ; Ch6 = `aem2-mathematiques/ch6-reduction-endomorphismes.html` (fiche mémo et cours CM6, exemple 11 du CM6, TD6 exos 1-7, documents CM6 + TD6). `ch6-td6-reduction.html` supprimée ; catalogue : Ch5 et Ch6 ; lien du Ch7 mis à jour.

## 2026-11-27 — Prépa DS SI (Dynamique, Énergétique, QCM C05)
- Page `aem2-si/ds-dynamique-capteurs.html` (entrée « DS » dans le catalogue) : QCM chronométré de 20 questions sur le C05 (+1/-1/0), 3 schémas test maison corrigés (portail à crémaillère, pont avec différentiel en couleur, trappe à vérin), exercices Bigeard de la thématique Dynamique à revoir.
- Pari signalé comme tel : Audi 4Motion (schéma en couleur), puis Quille pendulaire. Repère : le DS02 du 22/11/2025 reprenait Appontage et IARES.
- Valeurs maison recalculées en Python.

## 2026-11-27 — Corrigés annotés pour la prépa DS SI
- Page `aem2-si/ds-corriges-bigeard.html` : Audi 4Motion (Q1-13), Quille pendulaire (Q1-8), Survitesse d'ascenseur (Q1-12), d'après les corrigés Bigeard, au format par étapes ; énoncés recadrés en images (`aem2-si/img/dsc-*.png`) ; courbe de la puissance motrice tracée.
- Signalé : quille, L3 au lieu de L2 (Q1c), signe moins en trop (puissance de l'eau), « presque 30 % » (25 % de 30 kW) ; Audi, convention de signe de C1 (pièce 1 tournant à -omega) et coquille C1^m ; ascenseur, « intégrale de z dz ».
- Ajouts maison signalés (adhérence 4 roues contre 2, exigence 1.3 de la quille, hypothèse sur le rendement).

## 2026-11-27 — Formulaire C03-C04
- Page `aem2-si/c03-c04-formulaire.html` (entrée « Formules ») : formules classiques de dynamique et d'énergétique rangées par cas, 18 démonstrations repliables. Compléments hors cours signalés dans le pied de page (solides usuels, transmetteurs, démonstrations rédigées).

- **2026-12-03** : fiche de révision éval Ch7 maths AM2 (`aem2-mathematiques/ch7-fiche-revision.html`), d'après les consignes de la prof notées par l'étudiant (45 min, un système diagonalisable + un trigonalisable, pas d'ordre n, Dunford peu probable). Méthode, exemple donné par la prof corrigé, 2 entraînements, sujet blanc inventé (signalé comme tel), second membre et valeurs propres complexes en « au cas où ». Résultats vérifiés avec sympy. Puis, sur précision de l'étudiant : pas de 2×2, fiche refaite en 3×3 et partie « 4×4 facile » ajoutée.
- **2026-12-05** : fiche d'éval Ch7 (`aem2-mathematiques/ch7-fiche-revision.html`) recentrée : 3×3 seulement (partie 4×4 retirée), X'=AX+B, un exo A diagonalisable + un trigonalisable, pas de Dunford. Nouvelle partie « Avec B » (cas A : AX_p=-B ; cas B : PG=B avec 0 valeur propre = TD7 ex2 ; cas C : B(t) trigonalisable), question second membre ajoutée aux 2 exos du sujet blanc, complexes et exemple 2×2 en annexes. Résultats vérifiés avec sympy.
- **2026-12-05** : fiche d'éval Ch7 : ajout de la méthode ker(A-λI)² (partir de W, V=MW) suite à la remarque du prof, et exemple valeur triple dim 2 (#e3) où (A-λI)W=V bloque.
- **2026-12-05** : fiche Ch7, second membre rérédigé en partant de X'=AX+B puis P^-1 (calcul de P^-1 détaillé). L'étudiant va envoyer ses rédactions pour s'y aligner.
- **2026-12-05** : fiche Ch7, ajout du détail y'=ay+b(t) (variation de la constante + tableau), ancre #scalaire.
- **2026-12-11** : ajout de tout ce qui manquait par rapport à Moodle (maths, physique, SI).
  - Documents : corrigés Ch8 physique, TP8, DS1 et corrigé du test 2 (2026-2027), Exos6 électronique, DS02 SI de 2021-2022 à 2025-2026 (sujets seuls), cours et TD SI C06, prérequis statique des transmetteurs, courbe exemple 8 (maths Ch4). Pages annales SI créées pour 2021-2022, 2024-2025, 2025-2026.
  - Pages : TP8 corrigé dans `aem2-physique/ch8-forces-centrales.html` ; `annales/2026-2027/am2-physique/ds1-cette-annee.html` ; `aem2-si/c06-systemes-evenements-discrets.html` (cours, 7 exemples du poly, TD complet d'après les corrigés Bigeard).
  - Erreurs trouvées : corrigé TD8 ex3 (r_min : 4,1e-14 m et non 2,4e-14) ; DS1 ex2 Q5 (courant 56 mA > 28 mA) ; TP8 Q6 signe moins oublié ; poly C06 : chiffre 7 du code 3 parmi 5 (11001 et non 10001), « sortie à 0 » au lieu de 1 ; Bigeard avance papier sans transition M++ vers Erreur sur surintensité.
  - Points incertains : TP8 Q11-Q12 (bonus) et exemples du poly C06 corrigés par nous.
  - Non ajouté : TP pratiques de SI (Maxpid, Fusion 360, serre, construction métallique), livres sous droits d'auteur.

- 2026-12-11 : première vidéo de méthode (Gemini Notebook) sur `aem2-mathematiques/ch5-valeurs-propres.html#video` (3 min 50, 2,5 Mo, écran final coupé). Fichiers : `documents/aem2-mathematiques/ch5-valeurs-propres/video-methode.mp4` et `.jpg`. Attention : le site approche la limite de 1 Go de GitHub Pages, garder les vidéos très compressées.

- **2026-12-11** : SI AM2 C06 mal affiché. Le sommaire ne montrait ni le cours ni le TD (sections sans `h2` ou sans `id`) : une section avec `id` et `h2` par partie. Énoncés ex2, ex3 (codeur) et panneau solaire redécoupés depuis le PDF (phrases coupées, question 2 de l'ex2 absente). Formule a1 mise sur deux lignes (coupée sur téléphone).

- 2026-12-11 : vidéos de méthode ajoutées sur les maths AM2 ch1, ch4, ch6 et ch7 (6 à 9 min, 4 à 5 Mo, section `#video`, écran final coupé). Ch2 et ch3 programmées dans Gemini Notebook, pas encore récupérées.

- **2026-12-11** : site au-dessus de 1 Go. `documents/si-bigeard/` (441 PDF, 247 Mo) déplacé dans le dépôt `neocpt/revision-ecam-docs` (local : `claudeevision-docs`) ; `assets/pdf.html` redirige les anciens liens, pages chiffrées inchangées. 130 PDF compressés (125 Mo gagnés, rendu vérifié page par page, originaux dans l’historique Git).

- 2026-12-11 : vidéos d'électronique AM2 en préparation (Gemini Notebook). Ch1 à ch4 programmées pour la soirée, ch5 et ch6 à programmer après 14 h 06. Rien à voir sur le site tant qu'elles ne sont pas récupérées.

- 2026-12-12 : vidéos de méthode en ligne pour les maths ch2 et ch3 et pour l'électronique ch1 à ch6 (7 à 9 min chacune, section #video de chaque page).

- **2026-12-12** : AM2 Maths. (1) TD7 partie 3 (exercices 8 et 9) ajoutée à `aem2-mathematiques/ch7-systemes-differentiels.html` (#td7-ex8 : matrice à paramètre, diagonalisation seulement pour a = -1, cas a = 0 chaîne de Jordan, Dunford, exp(tB), trigonalisation de A_1 ; #td7-ex9 : trois équations non linéaires, demi-cercles en SVG). Scan du prof dans `documents/aem2-mathematiques/ch7-systemes-differentiels/TD7-partie3-scan-original.pdf`, énoncés recadrés `ch7-img/td7-ex8.png` et `td7-ex9.png`. Corrigé maison vérifié avec sympy (chaque solution réinjectée). (2) DS2 du 19/11/2026 corrigé : `annales/2026-2027/am2-maths/ds2-cette-annee.html` (QCM, cours, 3 exercices, graphes SVG des Q8 et Q9, bilan des points). Pas de corrigé officiel. Copie scannée (nom + note) NON publiée : version PDF OCR dans `revision-notes\copies-corrigees\`. Points incertains : annotations de points Q7, Q10, Q12 de la copie ; page 7/13 du sujet absente du scan ; QCM Q1 accepte C (régulier) alors que « ordinaire » est aussi vrai.

- 2026-12-12 : vidéos de méthode en ligne pour la physique AM2 ch7, ch8 et ch9 (6 à 7 min chacune).

- 2026-12-14 : resynchro Moodle. SI C06 (questions 3-5), C07, C08 ; physique DS2, Test3, corrigés Ch7/Ch9, page `aem2-physique/ch10-11-cours-tp.html` (cours Ch10-11, TP10, TP11, CNPE, correction maison). Incertain : Ch11 Q2 (lecture de la perspective), aide du TP11 (surface de la grande bobine).

- 2026-12-17 : SI AM2 C07, correction du prof en classe (TD exercice 1, Q1 à Q5, 2 photos du cahier) rangée dans `documents/aem2-si/c07-conversion-electromecanique/correction-prof-td1-p1.jpg` et `-p2.jpg`, liée dans « Documents donnés ». `aem2-si/c07-conversion-electromecanique.html` aligné sur sa démarche : Q1 refaite (modèle de l'induit en SVG, loi des mailles, régime permanent, arrêt donc E = 0), Q4 avec le bilan de puissances du prof en SVG (Pa, Pem = EI = Cem.Omega, Pu, pertes Joule et fer + méca). Résultats identiques à Bigeard (33 V ; Ke = 1,66 V.s/rad ; rendement 0,78 ; Pfm = 75, 175, 275, 325 W), aucune erreur trouvée. Le prof s'arrête à la Q5 : la suite reste d'après Bigeard.

- 2026-12-19 : maths AM2 Ch7 réécrit à la méthode du cours : exemples 4, 6, 12 (étape 1), 13, TD7 ex 1, 2, 4, 5, 6 et 8 (Q9). 3e vecteur pris dans ker(A-λI)², T colonne par colonne, Y=P⁻¹X, variation de la constante. Déterminants développés. Ex 3, 7, 8 (Q1-8) et 9 gardés.

- 2026-12-19 : maths AM2 Ch5 : TD5 ex 1, 2 et 4 réécrits (déterminants par opérations puis développement, systèmes complets pour les vecteurs propres, det 4×4 détaillé, Aⁿ par récurrence). Ex 3, 5 et 6 gardés.

- 2026-12-19 : maths AM2 Ch6 : TD6 ex 1, 2 (Q2), 4, 5 (Q4) et 7 réécrits, ex 3 complété (cas a=1). Plus d'astuce de matrice semblable ni de polynôme annulateur : déterminant, systèmes, dim E comparée à la multiplicité. Démonstration Y'=DY ajoutée. Ex 6 gardé.

- 2026-12-19 : maths AM2 Ch1 : TD1 ex 2 (1, 3, 5, 6), 3 (1, 3), 4 (1, 3, 7, 8), 5, 6 (3, 10, 11), 8 (7, 12, 14, 15), 10 (1, 3, 5), 12 et 15 réécrits. Corrigé : ex 2.6 (reste en o(1/√n) faux) et 8.12 (termes en x⁴/120 oubliés, résultat inchangé). Autres questions gardées.

- 2026-12-19 : Maths Ch2 : TD2 ex 1 (1,4,6,7), 2, 3 (2), 5, 6 et 9 réécrits (racines en facteur, système libre puis générateur, antécédents par système) ; ex 4, 7, 8, 10 gardés.

- 2026-12-19 : Maths Ch3 : TD3 ex 1 (3), 2, 3, 4, 5 (4), 6, 7, 9 (3), 10, 11, 12 réécrits (systèmes complets, linéarité, B=C+N et binôme, décomposition cherchée) ; ex 8 complété, ex 13 gardé.

- 2026-12-19 : Maths Ch4 : TD4 ex 1, 2, 4, 5, 6, 7 réécrits (réduction du domaine pas à pas, tableaux conjoints, pente au point singulier, position par le signe), ex 3 et 8 complétés.

- 2026-12-19 : Maths annexes : methodes-par-exercice alignée (racines en facteur, systèmes, noyau puis théorème du rang, B=C+N), un DL précisé dans ch4-exos ; revision-exercices-bonus gardée telle quelle.

- 2026-12-19 : Électronique Ch1 : TD1 ex 2, 3 (3), 4, 5 (1, 2, 4) réécrits (schémas BF et HF côte à côte, forme canonique par identification, loi des mailles et des nœuds) ; ex 1, 6 gardés.

- 2026-12-19 : Électronique Ch2 : TD2 ex 1 (2), 2 et 5 (2c) réécrits (rapport des raies Sn/En, dérivateur avec ω₀, |H| = 1/√(1+(ω₀/ω)²)), ex 4 (6) complété par la méthode du rapport des fondamentaux ; ex 3 gardé.

- 2026-12-19 : Électronique Ch3 : TD3 ex 3 (2), 4, 5 (1, 2, 4) réécrits (Millman à chaque nœud, schéma du suiveur tracé, forme canonique, tableau BF / x=1 / HF) ; ex 1, 2, 6 gardés. Énoncé de l'ex 3 corrigé : v_e est le potentiel de l'entrée −.

- 2026-12-19 : Électronique Ch4 : activité C4 ex 1 (2), 2 (1, 2) et 3 (1) réécrits (Millman en (+) et en (−), équation différentielle, signes des coefficients) ; questions de cours gardées.

- 2026-12-19 : Électronique Ch5 : TD5 ex 1 (3, 5, 6), 2 (2, 5) et 3 (6) réécrits (pont diviseur réel ≠ complexe, solution homogène + particulière, intégrale du courant, parties réelle et imaginaire) ; ex 4 gardé.

- 2026-12-19 : Électronique Ch6 : TD6 ex 1 (2), 2 (2 à 4) réécrits, ex 4 (linéarisation de e et f) détaillé, ex 3 : absence de raie à 50 Hz expliquée (deux composantes égales en opposition). Ex 5 et 6 gardés, fiches ALI et RLC cohérentes.

- 2026-12-19 : Physique Ch7 : TD7 ex 1, 2, 3 et 5 (2, 3) réécrits (bilan des moments signés, PFS, TMC vectoriel en base polaire, schémas tracés) ; ex 4 gardé. Erreurs corrigées : ex 3 « verticale descendante » au lieu d'ascendante, ex 1 moment de F compté positif dans la vérification.

- 2026-12-20 : Physique : page `aem2-physique/partiel-janvier-2027.html` (73 exercices du programme du partiel, ch. 3, 4, 7 à 11, triés par priorité). 47 corrigés repris des pages existantes ; 22 exercices de livres (Vidal, Badel, Finot) réécrits avec nos schémas et corrigés par nous ; 4 exercices de Thibierge (énoncés CC BY-NC-SA). Page générée par `revision-notes/partiel-physique/generer.py` : ne pas la modifier à la main. Corrigé aussi : « < » non échappés dans des formules de ds1-annee-derniere.html (2025-2026), qui coupaient le texte.

- 2026-12-20 : Physique AM2 : partiel de janvier 2026 (photos envoyées par l'utilisateur, nom et notes masqués) corrigé dans `annales/2025-2026/am2-physique/partiel-annee-derniere.html`. Pas de corrigé officiel : correction rédigée par nous, valeurs recalculées. Fiche du partiel 2027 : tableau de correspondance ajouté et priorités revues (Finot 16.9, TD10 ex. 1, cours ch. 10 Q9-10 et ch. 11 Q3 en priorité 1). Les deux pages sont générées par `revision-notes/partiel-physique/generer.py`.

- 2026-12-20 : Annales AM2 2024-2025 (promo P2028, archives envoyées par l'utilisateur) : partiels de janvier 2025 de physique, maths et SI corrigés, plus deux pages de DS et tests (ALI et rotation ; réduction et systèmes différentiels). Tests C01, C02, C03 de SI rangés avec leur corrigé officiel. Copies personnelles : noms, notes et réponses non publiés, énoncés de maths recopiés. Pas de corrigé officiel sauf « Table à colonnes » (Bigeard). Les partiels de 2027 durent 3 h : plan d'entraînement de 3 h ajouté sur chaque sujet. Pages générées par `revision-notes/partiel-physique/annales2025.py`.

- 2026-12-20 : Physique Ch8 : TD8 ex 2 (5), 3 (3), 4 (2, 3), 5 (1 à 3) et 6 (1) réécrits (moment cinétique calculé en vecteurs à l'infini, trinôme en u = r², conservation écrite en deux points), trajectoire de l'ex 2 et courbe Ep eff de l'ex 5 tracées. Ex 1 et fiche méthodes gardés.

- 2026-12-20 : Physique Ch9 : TD9 ex 2 (deuxième méthode par la conservation de l'énergie ajoutée) et ex 4 (équation différentielle et durée T résolues étape par étape) réécrits. Ex 1, 3, 5, 6, 7 gardés, déjà conformes.

- 2026-12-20 : Physique Ch10-11 : TD ex 4 (2 et 5 : force de Laplace en vecteurs, bilan projeté sur la base des rails), ex 7 (2 et 3 : flux total, Faraday, court-circuit) et ex 9 (2 à 4, calculs complexes détaillés) réécrits. Autres exercices gardés.

- 2026-12-20 : Fiches des partiels 2027 : 26 montages à ALI à savoir redessiner (régime linéaire, régime saturé, MVA, OQS) dans `aem2-physique/partiel-janvier-2027.html#montages-ali`, tous les DL usuels dans `aem2-mathematiques/partiel-janvier-2027.html#dl` (vérifiés par calcul). Boutons pour cacher et montrer les cartes.

- 2026-12-20 : SI C03 : TD ex 1.1 à 1.3 (les six intégrales A à F, quart de disque détaillé et base de symétrie), ex 3 (position dérivée deux fois, calculs en colonnes, torseurs ramenés en G), ex 4 et ex 5 (graphe des liaisons et figures de changement de base tracés, produits matrice-colonne et produits vectoriels écrits) réécrits ; résultats des ex 4 et 5 revérifiés avec Python. Ex 1.4, 1.5, 2 et 6 gardés. Une balise </p> manquante du cours corrigée.

- 2026-12-20 : SI C04 : TD ex 1.1 (théorème de König, calculs en colonnes), 1.2 (trois changements de base tracés, σ_O en colonnes), 2.1, 2.2, 3.1 (étapes ajoutées), 4.1 (puissances en torseurs, PFD en I puis en G), 4.2 (cinq puissances par torseurs), 5.1 (graphe des liaisons, vitesses en colonnes, Ieq démontrée) réécrits. Ex 5.2 : erreur corrigée, le bras de levier de la tige est r_T·cos α_T, donc γ et β sont divisés par r_T·cos α_T. Ex 3.2 gardé. Énergie de la tige 2 et t_a revérifiés avec Python.

- 2026-12-20 : SI C02 : la correction du TD suivait déjà la méthode du cours (cinématique puis statique). Ajouts : 7 graphes des liaisons tracés, changements de point écrits en colonnes (ex 1.2, pompe q5 et q8), fermeture de chaîne de la pompe écrite avec les trois torseurs. Résultats inchangés.

- 2026-12-20 : SI C06 : TD ex 3 q5 et q6 (girouette) réécrits : une somme de produits lue dans la table, puis factorisation, De Morgan pour d2 et e2. Ex 2 q2 : lecture du code-barres détaillée paquet par paquet. Les 7 expressions sont vérifiées avec Python sur les 8 directions. Autres exercices gardés (même méthode).

- 2026-12-20 : SI C07 : même méthode que le cours, seulement trois calculs détaillés (discriminant de Vmax, accélération angulaire du moteur, équation Cu = f(n)). SI C05 : erreur corrigée, 8 bits donnent 256 valeurs (0 à 255), pas 255. SI C01 et C05 : aucune correction de TD à réécrire (pas de TD officiel).

- 2026-12-20 : Fiche du partiel de SI régénérée (generer_ms.py) : seuls les corrigés repris des chapitres C02, C03, C04 et C06 changent. Fiches physique et maths relancées : aucun changement (déjà à jour).

- 2026-12-24 : 115 vidéos animées ajoutées (schémas qui bougent, vecteurs des forces, dérivées notées avec le point), en plus des vidéos déjà en ligne, qui restent en place. Physique ch7 à ch11 (31), SI C02 à C04 (46, avec une section « Bases en vidéo » sur C03 et C04), maths ch1, 4, 5, 6, 7 et fiche du partiel (38). Elles sont regroupées en 15 vidéos YouTube non répertoriées : chaque lecteur joue seulement son passage (`start` et `end` dans l'adresse). Résultats de maths recalculés avec Python (75, aucune erreur). À savoir : `partiel-janvier-2027.html` est générée par un script, il faut remettre les vidéos si on la régénère.

- 2026-12-27 : Méthodes pas à pas en tête de tous les chapitres AM2 de maths (ch1 à 7), SI (C01 à C08), électronique (ch1 à 6) et de physique ch7 à 9 : tableau « L'énoncé demande → Méthode », étapes, exercices « À toi » avec correction cachée, une ou deux vidéos animées sur un exercice type (partiel 2025, test 2024-2025 ou TD). Toutes les vidéos générées avec Gemini (méthodes, corrections de TD, exercices de SI C02 à C04) sont retirées des pages ; les corrections écrites et les vidéos animées par exercice restent. Énoncés « À toi » et leurs corrections rédigés par nous, résultats recalculés avec Python. Générateurs : `revision-notes/cours-refaits/` (phys_ch7, phys_ch9, elec, elec56, si, maths). Point incertain : le son des nouvelles vidéos n'a pas été écouté (voix de synthèse).

- 2026-12-27 : Physique ch8 : 8 vidéos refaites, la voix lisait « r min » comme « r minutes » (maintenant « r minimum »). Les vidéos des ex 3, ex 6 et du TP8 sont lues depuis le site au lieu de YouTube.

- 2026-12-27 : Onglet « Vidéos seulement » sur les 27 pages qui ont des vidéos (demande de l'utilisateur, pour réviser vite) : même ordre que la page, durée totale, lien vers le chapitre suivant. Code dans `assets/lecture.js`, adresse directe `page.html#videos`.

- 2026-12-27 : Les 43 vidéos de cours et de méthode sont lues depuis YouTube (6 fichiers non répertoriés) et retirées du site (environ 70 Mo de moins). Passages dans `videos-revision/youtube/cours.csv`, remplacement par `videos-revision/passer_youtube.py`.

- 2027-01-01 : Page `qcm.html` (demande de l'utilisateur) : 566 questions « par cœur » en physique, maths et SI, dont 350 au programme des partiels de janvier 2027 (ouvertes par défaut). Questions dans `assets/qcm/phys.js`, `math.js`, `sii.js` (une ligne = question ;; bonne réponse ;; 3 mauvaises ;; astuce). Sources : fiches mémo du site, annales, DS, tests et interros de cours. Lien direct : `qcm.html?m=math&c=m5,m6`.

- 2027-01-01 : Compteur de visites anonyme (demande de l'utilisateur) : `assets/compteur.js`, lancé par `gate.js` après le mot de passe, serveur dans le dossier local `compteur-revision`. Sécurité : la visionneuse `assets/pdf.html` n'ouvre plus que les documents de nos deux dépôts (un lien piégé pouvait lui faire lire un fichier d'un autre site), scripts externes figés en version et vérifiés par `integrity`.
