/* QCM « par cœur » : sciences de l'ingénieur. Même format que phys.js. */
(window.QCM = window.QCM || {}).sii = String.raw`
# s1 | 2 | C01 | Cotations GPS | aem2-si/ch4-cotations-gps.html | 1
Intervalle de tolérance ;; $IT=D_{max}-D_{min}$ ;; $IT=E_s+E_i$ ;; $IT=D+E_s-E_i$ ;; $IT=D_{max}+D_{min}$ ;; C'est aussi $E_s-E_i$. Tombé au test C01.
Dans $H7/g6$, la majuscule concerne ;; L'alésage ;; L'arbre ;; Le jeu ;; La rugosité ;; Majuscule : le trou. Minuscule : l'arbre.
Pour un alésage $H$, l'écart inférieur vaut ;; $0$ ;; $IT$ ;; $-IT$ ;; La moitié de l'$IT$ ;; Le diamètre mini est exactement la cote nominale.
$H7/g6$ est un ajustement ;; Avec jeu ;; Avec serrage ;; Incertain ;; Impossible à monter ;; De a à g : jeu.
$H7/p6$ est un ajustement ;; Avec serrage ;; Avec jeu ;; Avec un grand jeu ;; Glissant ;; L'arbre est plus gros que le trou.
$H7/m6$ est un ajustement ;; Incertain ;; Avec jeu ;; Avec serrage ;; Libre ;; On le monte au maillet : il y a jeu ou serrage selon les pièces.
Le plus petit intervalle de tolérance ;; $50H7m6$ ;; $50H8p7$ ;; $50H14c13$ ;; $50H9d9$ ;; Plus le chiffre est petit, plus c'est précis. Tombé au test C01.
Le plus facile à monter à la main ;; $50H7c5$ ;; $50H7g6$ ;; $50H7m5$ ;; $50H7p5$ ;; Plus la lettre est proche de a, plus il y a de jeu.
Unité de la rugosité $R_a$ ;; µm ;; mm ;; µm² ;; mm² ;; Tombé au test C01.
$R_a$ est ;; L'écart moyen arithmétique du profil ;; La hauteur maximale du profil ;; La tolérance du diamètre ;; Le défaut de planéité ;; $a$ comme arithmétique.
L'état de surface dépend-il du sens de mesure ? ;; Oui ;; Non, jamais ;; Seulement pour un cylindre ;; Seulement en microns ;; Les stries d'usinage ont une direction.
Tolérances sans référence ;; Les tolérances de forme ;; Les tolérances d'orientation ;; Les tolérances de position ;; Les tolérances de battement ;; Une forme se juge toute seule.
Tolérance de forme ;; Planéité ;; Parallélisme ;; Localisation ;; Symétrie ;; Avec rectitude, circularité, cylindricité.
Tolérance d'orientation ;; Perpendicularité ;; Planéité ;; Coaxialité ;; Localisation ;; Avec parallélisme et inclinaison.
Tolérance de position ;; Localisation ;; Parallélisme ;; Cylindricité ;; Perpendicularité ;; Avec symétrie et coaxialité.
Zone de tolérance précédée de ø ;; Un cylindre de diamètre $t$ ;; Deux plans distants de $t$ ;; Une sphère de rayon $t$ ;; Deux cercles distants de $t$ ;; Sans ø : deux plans, ou deux droites.
Zone de tolérance d'une planéité de 0,1 ;; Deux plans parallèles distants de 0,1 mm ;; Un cylindre de diamètre 0,1 mm ;; Deux droites distantes de 0,1 mm ;; Deux plans perpendiculaires ;; La surface réelle doit tenir entre les deux.
Zone de tolérance d'une cylindricité de 0,1 ;; Deux cylindres coaxiaux, rayons distants de 0,1 mm ;; Un cylindre de diamètre 0,1 mm ;; Deux plans distants de 0,1 mm ;; Deux cercles de même rayon ;; Elle englobe rectitude et circularité. Tombé au test C01.
Principe d'indépendance ;; Chaque exigence se respecte séparément des autres ;; Chaque pièce est indépendante ;; Les cotes s'ajoutent ;; La forme dépend de la dimension ;; Sauf indication spéciale, comme l'exigence d'enveloppe.
Inclinaison maximale avec une tolérance $t$ sur une longueur $L$ ;; $\tan\theta=\dfrac tL$ ;; $\tan\theta=\dfrac Lt$ ;; $\theta=t\,L$ ;; $\cos\theta=\dfrac tL$ ;; Un triangle de hauteur $t$ et de base $L$.
# s2 | 2 | C02 | Théorie des mécanismes | aem2-si/c02-theorie-mecanismes.html | 1
Nombre cyclomatique ;; $\gamma=N_L-N_S+1$ ;; $\gamma=N_S-N_L+1$ ;; $\gamma=N_L+N_S-1$ ;; $\gamma=N_L-N_S-1$ ;; Le nombre de boucles. $N_L$ liaisons, $N_S$ solides, bâti compris.
Hyperstatisme, étude cinématique ;; $h=m-I_c+6\gamma$ ;; $h=m-I_c-6\gamma$ ;; $h=m+I_c-6\gamma$ ;; $h=6\gamma-I_c-m$ ;; $E_c=6\gamma$ équations.
Hyperstatisme, étude statique ;; $h=m-E_s+I_s$ ;; $h=m+E_s-I_s$ ;; $h=E_s-I_s-m$ ;; $h=I_s-m-E_s$ ;; $E_s=6(N_S-1)$.
Nombre d'équations statiques ;; $6(N_S-1)$ ;; $6\gamma$ ;; $6N_S$ ;; $6N_L$ ;; On n'isole pas le bâti.
$h=0$ veut dire ;; Isostatique ;; Hyperstatique ;; Mobile ;; Bloqué ;; Toutes les actions de liaison se calculent.
$h>0$ veut dire ;; Hyperstatique ;; Isostatique ;; Impossible à monter ;; Sans mobilité ;; Il faut des conditions géométriques, donc de la précision.
Que représente $h$ ? ;; Le nombre d'inconnues statiques qu'on ne peut pas calculer ;; Le nombre de mouvements possibles ;; Le nombre de liaisons ;; Le nombre de boucles ;; Tombé au DS1 2023.
Mobilité $m$ ;; $m=m_u+m_i$ ;; $m=m_u-m_i$ ;; $m=m_u\times m_i$ ;; $m=6-h$ ;; Utile plus interne.
Mobilité à partir du système cinématique ;; $m=I_c-\operatorname{rg}(E_c)$ ;; $m=E_c-\operatorname{rg}(E_c)$ ;; $m=I_c+\operatorname{rg}(E_c)$ ;; $m=\operatorname{rg}(E_c)$ ;; Inconnues moins équations indépendantes.
Hyperstatisme à partir du système cinématique ;; $h=E_c-\operatorname{rg}(E_c)$ ;; $h=I_c-\operatorname{rg}(E_c)$ ;; $h=\operatorname{rg}(E_c)$ ;; $h=E_c+\operatorname{rg}(E_c)$ ;; Le nombre d'équations en trop.
Pour une liaison : degrés de liberté + inconnues statiques ;; $6$ ;; $3$ ;; $12$ ;; $h$ ;; Ce qui ne bouge pas transmet un effort.
Liaisons en parallèle : on ajoute ;; Les torseurs statiques ;; Les torseurs cinématiques ;; Les masses ;; Les degrés de liberté ;; Les torseurs cinématiques, eux, sont égaux.
Liaisons en série : on ajoute ;; Les torseurs cinématiques ;; Les torseurs statiques ;; Les inconnues statiques ;; Les efforts ;; Les torseurs statiques, eux, sont égaux.
Changer le point d'un moment ;; $\vec M_B=\vec M_A+\overrightarrow{BA}\wedge\vec R$ ;; $\vec M_B=\vec M_A+\overrightarrow{AB}\wedge\vec R$ ;; $\vec M_B=\overrightarrow{BA}\wedge\vec R$ ;; $\vec M_B=\vec M_A$ ;; « BABAR » : B, A, BA, R.
Vitesse d'un autre point du solide ;; $\vec V_B=\vec V_A+\overrightarrow{BA}\wedge\vec\Omega$ ;; $\vec V_B=\vec V_A+\overrightarrow{AB}\wedge\vec\Omega$ ;; $\vec V_B=\overrightarrow{BA}\wedge\vec\Omega$ ;; $\vec V_B=\vec V_A$ ;; Même formule BABAR, avec $\vec\Omega$ comme résultante.
Liaison pivot : degrés de liberté ;; $1$ ;; $2$ ;; $3$ ;; $5$ ;; Une rotation. Donc 5 inconnues statiques.
Liaison pivot glissant ;; $2$ degrés de liberté ;; $1$ degré de liberté ;; $3$ degrés de liberté ;; $4$ degrés de liberté ;; Une rotation et une translation sur le même axe.
Liaison rotule (sphérique) ;; $3$ degrés de liberté ;; $2$ degrés de liberté ;; $4$ degrés de liberté ;; $5$ degrés de liberté ;; Trois rotations, aucune translation.
Liaison appui plan ;; $3$ degrés de liberté ;; $1$ degré de liberté ;; $2$ degrés de liberté ;; $5$ degrés de liberté ;; Deux translations et une rotation.
Liaison ponctuelle (sphère-plan) ;; $5$ degrés de liberté ;; $4$ degrés de liberté ;; $3$ degrés de liberté ;; $1$ degré de liberté ;; Un seul effort, suivant la normale.
Linéaire annulaire (sphère-cylindre) ;; $4$ degrés de liberté ;; $2$ degrés de liberté ;; $3$ degrés de liberté ;; $5$ degrés de liberté ;; Trois rotations et une translation.
Inconnues statiques d'une liaison pivot ;; $5$ ;; $1$ ;; $6$ ;; $3$ ;; Il manque le moment autour de l'axe.
Liaison hélicoïdale : lien entre vitesses ($p$ = pas) ;; $V=\dfrac p{2\pi}\,\omega$ ;; $V=p\,\omega$ ;; $V=\dfrac{2\pi}p\,\omega$ ;; $V=2\pi p\,\omega$ ;; Un tour, soit $2\pi$, fait avancer d'un pas.
Liaison hélicoïdale : couple $N$ pour un effort $Z$ (en valeur) ;; $\dfrac p{2\pi}Z$ ;; $\dfrac{2\pi}pZ$ ;; $p\,Z$ ;; $0$ ;; Le corrigé du test C02 met un signe moins, car la puissance de la liaison est nulle.
Inconnues comptées pour une hélicoïdale en cinématique ;; $1$ ;; $2$ ;; $5$ ;; $0$ ;; $V$ et $\omega$ sont liées. Rappelé au test C02.
Le moment d'un torseur couple ;; Est le même en tout point ;; Est nul en tout point ;; Change avec le point ;; N'existe pas ;; Sa résultante est nulle.
# s3 | 2 | C03 | Dynamique du solide | aem2-si/c03-dynamique-solide.html | 1
Référentiel galiléen selon le cours ;; En translation rectiligne uniforme par rapport à Copernic ;; Fixe par rapport à tout l'univers ;; Centré sur la Terre ;; En rotation uniforme ;; Question 1 de ton DS1.
Théorème de la résultante dynamique ;; $\sum\vec F_{ext}=m\,\vec\Gamma_G$ ;; $\sum\vec F_{ext}=m\,\vec V_G$ ;; $\sum\vec F_{ext}=\vec0$ ;; $\sum\vec F_{ext}=\vec\delta_G$ ;; Question 2 de ton DS1.
Théorème du moment dynamique ;; $\sum\vec M_A=\vec\delta_A$ ;; $\sum\vec M_A=\vec\sigma_A$ ;; $\sum\vec M_A=m\vec\Gamma_G$ ;; $\sum\vec M_A=I.\vec\Omega$ ;; Au même point des deux côtés.
Solide en translation : $\vec\delta_G$ vaut ;; $\vec0$ ;; $m\vec\Gamma_G$ ;; $J\ddot\theta\,\vec z$ ;; $\overrightarrow{AG}\wedge m\vec\Gamma_G$ ;; En $G$ seulement. Question 3 de ton DS1.
Une matrice d'inertie est toujours ;; Symétrique ;; Diagonale ;; Nulle sur la diagonale ;; De trace nulle ;; Question 4 de ton DS1.
Un solide dynamiquement équilibré est forcément ;; Statiquement équilibré ;; Statiquement déséquilibré ;; Immobile ;; Sans moment d'inertie ;; Question 5 de ton DS1.
Équilibrage statique ;; $G$ est sur l'axe de rotation ;; $D=E=0$ ;; $\omega$ est constante ;; $A=B$ ;; Dynamique : en plus, $D=E=0$ (axe $z$).
Plan de symétrie $(O,\vec x,\vec y)$ ;; $D=0$ et $E=0$ ;; $F=0$ et $E=0$ ;; $D=0$ et $F=0$ ;; $A=B=C$ ;; Les produits avec $z$ sont nuls. Question 6 de ton DS1.
Moment cinétique en un point $A$ quelconque ;; $I_A.\vec\Omega+m\overrightarrow{AG}\wedge\vec V_A$ ;; $I_A.\vec\Omega+m\overrightarrow{AG}\wedge\vec V_G$ ;; $I_A\wedge\vec\Omega$ ;; $m\vec V_G$ ;; Si $A$ est fixe ou $A=G$, il reste $I.\vec\Omega$. Question 7 de ton DS1.
Forces ajoutées en référentiel non galiléen ;; Les forces d'inertie ;; Les forces de gravitation ;; Les frottements internes ;; Les actions de liaison ;; Question 8 de ton DS1.
Torseur dynamique en $O$ sur l'axe fixe $(O,\vec z)$ ;; $\{m\vec\Gamma_G\,;\,J\ddot\theta\,\vec z\}$ ;; $\{\vec0\,;\,J\ddot\theta\,\vec z\}$ ;; $\{m\vec V_G\,;\,J\dot\theta\,\vec z\}$ ;; $\{m\vec\Gamma_G\,;\,\vec0\}$ ;; La résultante n'est nulle que si $G$ est sur l'axe. Question 9 de ton DS1.
Produit d'inertie $F$ ;; $\displaystyle\int xy\,dm$ ;; $\displaystyle\int xz\,dm$ ;; $\displaystyle\int yz\,dm$ ;; $\displaystyle\int(x^2+y^2)\,dm$ ;; $D$ : $yz$. $E$ : $xz$. $F$ : $xy$. Question 10 de ton DS1.
Produit d'inertie $D$ ;; $\displaystyle\int yz\,dm$ ;; $\displaystyle\int xz\,dm$ ;; $\displaystyle\int xy\,dm$ ;; $\displaystyle\int x^2\,dm$ ;; La lettre qui manque est $x$, comme pour $A$.
Moment d'inertie $A$ (axe $x$) ;; $\displaystyle\int(y^2+z^2)\,dm$ ;; $\displaystyle\int x^2\,dm$ ;; $\displaystyle\int(x^2+y^2)\,dm$ ;; $\displaystyle\int yz\,dm$ ;; La distance à l'axe $x$ dépend de $y$ et $z$.
Moment d'inertie $C$ (axe $z$) ;; $\displaystyle\int(x^2+y^2)\,dm$ ;; $\displaystyle\int(y^2+z^2)\,dm$ ;; $\displaystyle\int z^2\,dm$ ;; $\displaystyle\int xy\,dm$ ;; La distance à l'axe $z$.
Matrice d'inertie ;; $\begin{pmatrix}A&-F&-E\\-F&B&-D\\-E&-D&C\end{pmatrix}$ ;; $\begin{pmatrix}A&F&E\\F&B&D\\E&D&C\end{pmatrix}$ ;; $\begin{pmatrix}A&-D&-E\\-D&B&-F\\-E&-F&C\end{pmatrix}$ ;; $\begin{pmatrix}A&-F&-E\\F&B&-D\\E&D&C\end{pmatrix}$ ;; Des moins partout sauf sur la diagonale.
Résultante du torseur cinétique ;; $m\vec V_G$ ;; $m\vec\Gamma_G$ ;; $\vec\Omega$ ;; $\vec\sigma_A$ ;; Cinétique : vitesse. Dynamique : accélération.
Passer du moment cinétique au moment dynamique en $G$ ;; $\vec\delta_G=\dfrac{d\vec\sigma_G}{dt}$ ;; $\vec\delta_G=m\,\vec\sigma_G$ ;; $\vec\delta_G=\displaystyle\int\vec\sigma_G\,dt$ ;; $\vec\delta_G=\vec\Omega\wedge\vec\sigma_G$ ;; Vrai en $G$ ou en un point fixe.
Changer le point du moment dynamique ;; $\vec\delta_A=\vec\delta_G+\overrightarrow{AG}\wedge m\vec\Gamma_G$ ;; $\vec\delta_A=\vec\delta_G+\overrightarrow{GA}\wedge m\vec\Gamma_G$ ;; $\vec\delta_A=\vec\delta_G$ ;; $\vec\delta_A=\vec\delta_G+\overrightarrow{AG}\wedge m\vec V_G$ ;; Comme pour tous les torseurs.
Huygens pour un moment d'inertie ;; $J_\Delta=J_{\Delta_G}+md^2$ ;; $J_\Delta=J_{\Delta_G}-md^2$ ;; $J_\Delta=J_{\Delta_G}+md$ ;; $J_\Delta=md^2$ ;; Le minimum est toujours en $G$.
Dériver un vecteur d'une base mobile ;; $\dfrac{d\vec u}{dt}\Big|_1=\dfrac{d\vec u}{dt}\Big|_2+\vec\Omega_{2/1}\wedge\vec u$ ;; $\dfrac{d\vec u}{dt}\Big|_1=\dfrac{d\vec u}{dt}\Big|_2+\vec\Omega_{1/2}\wedge\vec u$ ;; $\dfrac{d\vec u}{dt}\Big|_1=\dfrac{d\vec u}{dt}\Big|_2$ ;; $\dfrac{d\vec u}{dt}\Big|_1=\vec\Omega_{2/1}\cdot\vec u$ ;; Formule de Bour.
Dérivée de $\vec x_1$ si $\theta=(\vec x_0,\vec x_1)$ autour de $\vec z$ ;; $\dot\theta\,\vec y_1$ ;; $-\dot\theta\,\vec y_1$ ;; $\dot\theta\,\vec x_1$ ;; $\dot\theta\,\vec y_0$ ;; Le vecteur suivant dans le sens de rotation.
Dérivée de $\vec y_1$ si $\theta=(\vec x_0,\vec x_1)$ autour de $\vec z$ ;; $-\dot\theta\,\vec x_1$ ;; $\dot\theta\,\vec x_1$ ;; $-\dot\theta\,\vec y_1$ ;; $\dot\theta\,\vec x_0$ ;; Un quart de tour de plus donne un moins.
Rotation autour d'un axe fixe ;; $\sum M_\Delta=J_\Delta\ddot\theta$ ;; $\sum M_\Delta=J_\Delta\dot\theta$ ;; $\sum M_\Delta=m\ddot\theta$ ;; $\sum M_\Delta=\tfrac12J_\Delta\dot\theta^2$ ;; La version « rotation » de $F=ma$.
Première étape d'un PFD ;; Isoler un solide et faire le bilan des actions extérieures ;; Dériver l'énergie ;; Calculer le rendement ;; Écrire $h$ ;; Ensuite on choisit le point et l'équation utiles.
# s4 | 2 | C04 | Énergétique du solide | aem2-si/c04-energetique-solide.html | 1
Théorème de l'énergie cinétique (puissances) ;; $\dfrac{dE_c}{dt}=P_{ext}+P_{int}$ ;; $\dfrac{dE_c}{dt}=P_{ext}$ seulement ;; $E_c=P_{ext}+P_{int}$ ;; $\dfrac{dE_c}{dt}=P_{ext}-P_{int}$ ;; Ne pas oublier les puissances intérieures.
Énergie cinétique en translation ;; $\tfrac12mV^2$ ;; $mV^2$ ;; $\tfrac12J\omega^2$ ;; $mgh$ ;; Tous les points ont la même vitesse.
Énergie cinétique, rotation autour d'un axe fixe ;; $\tfrac12J\omega^2$ ;; $J\omega$ ;; $\tfrac12J\omega$ ;; $\tfrac12m\omega^2$ ;; $J$ par rapport à cet axe.
Énergie cinétique d'un solide quelconque (König) ;; $\tfrac12mV_G^2+\tfrac12J_G\omega^2$ ;; $\tfrac12mV_G^2$ ;; $\tfrac12J_G\omega^2$ ;; $mV_G^2+J_G\omega^2$ ;; Translation de $G$ plus rotation autour de $G$.
Puissance d'une force ;; $\vec F\cdot\vec V$ ;; $\vec F\wedge\vec V$ ;; $F\,\omega$ ;; $\dfrac FV$ ;; La vitesse du point où la force s'applique.
Puissance d'un couple ;; $C\,\omega$ ;; $C\,V$ ;; $\tfrac12C\omega^2$ ;; $\dfrac C\omega$ ;; $\omega$ en rad/s, pas en tr/min.
Puissance avec deux torseurs ;; $\vec R\cdot\vec V_A+\vec M_A\cdot\vec\Omega$ ;; $\vec R\cdot\vec\Omega+\vec M_A\cdot\vec V_A$ ;; $\vec R\wedge\vec V_A$ ;; $\vec R\cdot\vec M_A$ ;; Les deux torseurs au même point.
Puissance intérieure d'une liaison parfaite ;; $0$ ;; $C\,\omega$ ;; $mgV$ ;; $-\tfrac12J\omega^2$ ;; Pas de frottement, pas de perte.
Rendement ;; $\eta=\dfrac{P_{utile}}{P_{fournie}}$ ;; $\eta=\dfrac{P_{fournie}}{P_{utile}}$ ;; $\eta=P_{utile}-P_{fournie}$ ;; $\eta=\dfrac{P_{pertes}}{P_{fournie}}$ ;; Toujours entre 0 et 1.
Rendement de plusieurs étages en série ;; Le produit des rendements ;; La somme des rendements ;; La moyenne des rendements ;; Le plus grand rendement ;; Donc il baisse à chaque étage.
Inertie équivalente ramenée à l'arbre moteur ;; $E_c=\tfrac12J_{eq}\,\omega_m^2$ ;; $J_{eq}=\sum J_i$ toujours ;; $E_c=J_{eq}\,\omega_m$ ;; $J_{eq}=\tfrac12\omega_m^2$ ;; On écrit toute l'énergie avec une seule vitesse.
Inertie $J_2$ ramenée au moteur si $\omega_2=r\,\omega_m$ ;; $J_2\,r^2$ ;; $J_2\,r$ ;; $\dfrac{J_2}{r^2}$ ;; $J_2$ ;; Le rapport est au carré.
Masse $M$ ramenée au moteur si $V=k\,\omega_m$ ;; $M\,k^2$ ;; $M\,k$ ;; $\dfrac M{k^2}$ ;; $\tfrac12M\,k^2$ ;; $\tfrac12MV^2=\tfrac12Mk^2\omega_m^2$.
Roulement sans glissement (rayon $R$) ;; $V=R\,\omega$ ;; $V=\dfrac\omega R$ ;; $V=\tfrac12R\,\omega$ ;; $V=R^2\omega$ ;; La vitesse du point de contact est nulle.
À vitesse constante, le TEC donne ;; $P_{ext}+P_{int}=0$ ;; $P_{ext}=0$ ;; $E_c=0$ ;; $P_{int}=0$ ;; L'énergie cinétique ne change plus.
Passer de $N$ (tr/min) à $\omega$ (rad/s) ;; $\omega=\dfrac{2\pi N}{60}$ ;; $\omega=\dfrac{60N}{2\pi}$ ;; $\omega=2\pi N$ ;; $\omega=\dfrac N{60}$ ;; Un tour vaut $2\pi$, une minute vaut 60 s.
# s5 | 2 | C05 | Capteurs | aem2-si/c05-capteurs.html | 1
Rôle d'un capteur ;; Acquérir : transformer une grandeur physique en signal ;; Convertir l'énergie ;; Distribuer l'énergie ;; Transmettre le mouvement ;; Premier bloc de la chaîne d'information.
Les 3 fonctions de la chaîne d'information ;; Acquérir, traiter, communiquer ;; Alimenter, distribuer, convertir ;; Acquérir, convertir, agir ;; Mesurer, moduler, transmettre ;; Le reste est dans la chaîne d'énergie.
La partie du capteur qui subit la grandeur mesurée ;; Le corps d'épreuve ;; Le transducteur ;; Le conditionneur ;; Le filtre ;; Ensuite vient le transducteur, puis le conditionneur.
Le transducteur ;; Convertit l'effet en signal électrique ;; Se déforme sous l'effort ;; Affiche le résultat ;; Amplifie seulement ;; Il suit le corps d'épreuve.
Sensibilité d'un capteur ;; $\dfrac{\Delta\text{sortie}}{\Delta\text{entrée}}$ ;; $\dfrac{\Delta\text{entrée}}{\Delta\text{sortie}}$ ;; La plus petite variation visible ;; L'étendue de mesure ;; C'est la pente de la caractéristique.
Résolution ;; La plus petite variation détectable ;; La pente de la caractéristique ;; L'erreur moyenne ;; Le temps de réponse ;; À ne pas confondre avec la sensibilité.
Un capteur fidèle ;; Donne des mesures peu dispersées ;; Donne une moyenne égale à la vraie valeur ;; Répond vite ;; Est linéaire ;; La moyenne correcte, c'est la justesse.
Un capteur juste ;; A une moyenne proche de la vraie valeur ;; A des mesures peu dispersées ;; A une grande étendue ;; A une sortie numérique ;; Juste et fidèle : précis.
Erreur d'offset ;; Décalage constant de la sortie ;; Mauvaise pente ;; Courbe non droite ;; Aller et retour différents ;; La droite est décalée vers le haut ou le bas.
Erreur d'hystérésis ;; Aller et retour donnent des valeurs différentes ;; Décalage constant ;; Mauvaise pente ;; Réponse trop lente ;; Comme pour le comparateur en électronique.
Jauge de déformation ;; $\dfrac{\Delta R}R=k\,\varepsilon$ ;; $\dfrac{\Delta R}R=\dfrac\varepsilon k$ ;; $\Delta R=k\,F$ ;; $R=k\,\varepsilon$ ;; $k$ vaut environ 2.
Facteur de jauge (sans piézorésistivité) ;; $k=1+2\nu$ ;; $k=1-2\nu$ ;; $k=2+\nu$ ;; $k=\dfrac1{1+\nu}$ ;; $\nu$ est le coefficient de Poisson.
Le pont de Wheatstone sert à ;; Mesurer de très petites variations de résistance ;; Alimenter un moteur ;; Filtrer un signal ;; Coder une position ;; Équilibré, sa sortie est nulle.
Codeur incrémental : connaître le sens de rotation ;; Deux pistes A et B décalées d'un quart de période ;; Une seule piste ;; Le code Gray ;; Le top zéro ;; On regarde laquelle est en avance.
Codeur absolu à $n$ pistes ;; $2^n$ positions par tour ;; $2n$ positions par tour ;; $n^2$ positions par tour ;; $n$ positions par tour ;; Une piste par bit.
Pourquoi le code Gray sur un codeur absolu ? ;; Un seul bit change entre deux positions voisines ;; Il utilise moins de pistes ;; Il donne le sens de rotation ;; Il est plus facile à additionner ;; Pas de fausse lecture au passage.
Un capteur TOR délivre ;; $0$ ou $1$ ;; Un signal continu ;; Un mot de plusieurs bits ;; Une fréquence ;; TOR : tout ou rien.
Fréquence de résonance $LC$ d'un capteur inductif ;; $\dfrac1{2\pi\sqrt{LC}}$ ;; $2\pi\sqrt{LC}$ ;; $\dfrac1{\sqrt{LC}}$ ;; $\dfrac{\sqrt{LC}}{2\pi}$ ;; $\frac1{\sqrt{LC}}$ seul, c'est la pulsation.
# s6 | 2 | C06 | Systèmes à événements discrets | aem2-si/c06-systemes-evenements-discrets.html | 1
$a+\bar a$ ;; $1$ ;; $0$ ;; $a$ ;; $2a$ ;; L'un des deux vaut forcément 1.
$a\cdot\bar a$ ;; $0$ ;; $1$ ;; $a$ ;; $a^2$ ;; Jamais les deux à 1 en même temps.
$a+a$ ;; $a$ ;; $2a$ ;; $1$ ;; $0$ ;; En logique, le + veut dire OU.
$a+1$ ;; $1$ ;; $a$ ;; $a+1$ ;; $0$ ;; OU avec 1 : toujours vrai.
$a+ab$ ;; $a$ ;; $b$ ;; $ab$ ;; $1$ ;; Absorption : $a(1+b)=a$.
$a+\bar ab$ ;; $a+b$ ;; $ab$ ;; $a$ ;; $b$ ;; Si $a=0$, il reste $b$.
De Morgan : $\overline{a+b}$ ;; $\bar a\cdot\bar b$ ;; $\bar a+\bar b$ ;; $a\cdot b$ ;; $\overline{a\cdot b}$ ;; On casse la barre et on change l'opération.
De Morgan : $\overline{a\cdot b}$ ;; $\bar a+\bar b$ ;; $\bar a\cdot\bar b$ ;; $a+b$ ;; $\overline{a+b}$ ;; On casse la barre et on change l'opération.
OU exclusif $a\oplus b$ ;; $a\bar b+\bar ab$ ;; $ab+\bar a\bar b$ ;; $a+b$ ;; $\overline{ab}$ ;; Vrai si les deux sont différents.
Symbole normalisé de la porte ET ;; & ;; ≥1 ;; =1 ;; 1 avec un rond ;; ≥1 : OU. =1 : OU exclusif.
Symbole normalisé de la porte OU ;; ≥1 ;; & ;; =1 ;; 1 ;; Au moins une entrée à 1.
Nombre de lignes d'une table de vérité à $n$ entrées ;; $2^n$ ;; $2n$ ;; $n^2$ ;; $n$ ;; 3 entrées : 8 lignes.
Un octet ;; 8 bits ;; 4 bits ;; 10 bits ;; 16 bits ;; De 0 à 255.
Un chiffre hexadécimal correspond à ;; 4 bits ;; 2 bits ;; 8 bits ;; 16 bits ;; $2^4=16$ valeurs, de 0 à F.
$F$ en hexadécimal vaut ;; $15$ ;; $16$ ;; $14$ ;; $10$ ;; A vaut 10, donc F vaut 15.
Plus grand nombre sur $n$ bits ;; $2^n-1$ ;; $2^n$ ;; $2^{n-1}$ ;; $2n-1$ ;; On commence à 0.
$(1010)_2$ en décimal ;; $10$ ;; $8$ ;; $12$ ;; $5$ ;; $8+2$.
Code DCB (ou BCD) ;; Chaque chiffre décimal est codé sur 4 bits ;; Tout le nombre est codé en binaire ;; Un seul bit change à chaque fois ;; Chaque chiffre est codé sur 8 bits ;; 25 donne 0010 0101.
Logique combinatoire ;; La sortie dépend seulement des entrées actuelles ;; La sortie dépend du passé ;; La sortie dépend du temps ;; La sortie est aléatoire ;; Si le passé compte : séquentielle.
Diagramme d'états : une transition s'écrit ;; événement [garde] / effet ;; [événement] garde / effet ;; effet [garde] / événement ;; garde / événement [effet] ;; La condition est toujours entre crochets.
Une transition est franchie si ;; L'événement arrive et la garde est vraie ;; La garde est vraie, même si l'événement n'arrive pas ;; L'événement arrive, même si la garde est fausse ;; L'activité est toujours finie ;; Il faut les deux, et que l'état de départ soit actif.
Dans un état, $\texttt{entry}$ désigne ;; L'action faite en entrant ;; L'activité pendant tout l'état ;; L'action faite en sortant ;; La condition d'entrée ;; $\texttt{do}$ : pendant. $\texttt{exit}$ : en sortant.
Nombre de façons de choisir $p$ objets parmi $n$ ;; $\dfrac{n!}{p!\,(n-p)!}$ ;; $\dfrac{n!}{(n-p)!}$ ;; $n^p$ ;; $p!$ ;; L'ordre ne compte pas.
# s7 | 2 | C07 | Conversion électromécanique | aem2-si/c07-conversion-electromecanique.html | 0
Moteur à courant continu : loi des mailles ;; $U=E+RI$ ;; $U=E-RI$ ;; $U=RI-E$ ;; $U=E$ ;; Une f.c.é.m. et une résistance.
f.c.é.m. d'un moteur à courant continu ;; $E=K\,\omega$ ;; $E=K\,I$ ;; $E=R\,I$ ;; $E=\dfrac\omega K$ ;; Plus il tourne vite, plus $E$ est grande.
Couple d'un moteur à courant continu ;; $C=K\,I$ ;; $C=K\,\omega$ ;; $C=K\,U$ ;; $C=\dfrac IK$ ;; Le couple, c'est le courant.
Pertes Joule ;; $RI^2$ ;; $RI$ ;; $\dfrac{U}{R}$ ;; $EI$ ;; $EI$, c'est la puissance électromagnétique.
Vitesse de synchronisme ($p$ paires de pôles, tr/min) ;; $\dfrac{60f}p$ ;; $\dfrac{60p}f$ ;; $60fp$ ;; $\dfrac f p$ ;; 50 Hz et $p=2$ : 1500 tr/min.
Glissement ;; $\dfrac{\Omega_s-\Omega}{\Omega_s}$ ;; $\dfrac{\Omega_s-\Omega}{\Omega}$ ;; $\dfrac{\Omega}{\Omega_s}$ ;; $\Omega_s-\Omega$ ;; Quelques pour cent en charge normale.
Pertes Joule au rotor d'un asynchrone ;; $g\,P_{tr}$ ;; $(1-g)P_{tr}$ ;; $\dfrac{P_{tr}}g$ ;; $P_{tr}$ ;; $P_{tr}$ est la puissance transmise au rotor.
Faire varier la vitesse d'un asynchrone ;; $\dfrac Vf$ constant ;; $V\,f$ constant ;; $V$ seule ;; $g$ constant ;; Pour garder le même flux, donc le même couple.
# s8 | 2 | C08 | Convertisseurs statiques | aem2-si/c08-convertisseurs-statiques.html | 0
Un hacheur convertit ;; Continu en continu ;; Alternatif en continu ;; Continu en alternatif ;; Alternatif en alternatif ;; Il règle la valeur moyenne.
Un onduleur convertit ;; Continu en alternatif ;; Alternatif en continu ;; Continu en continu ;; Alternatif en alternatif ;; Il crée une onde.
Un redresseur convertit ;; Alternatif en continu ;; Continu en alternatif ;; Continu en continu ;; Alternatif en alternatif ;; Avec des diodes ou des thyristors.
Un gradateur convertit ;; Alternatif en alternatif, même fréquence ;; Alternatif en continu ;; Continu en continu ;; Continu en alternatif ;; Exemple : un variateur de lumière.
Rapport cyclique ;; $\alpha=\dfrac{t_{on}}T$ ;; $\alpha=\dfrac T{t_{on}}$ ;; $\alpha=t_{on}\,T$ ;; $\alpha=\dfrac{t_{off}}T$ ;; Entre 0 et 1.
Tension moyenne d'un hacheur série ;; $\alpha V$ ;; $\dfrac V\alpha$ ;; $(1-\alpha)V$ ;; $(2\alpha-1)V$ ;; $(2\alpha-1)V$, c'est le hacheur 4 quadrants.
Tension moyenne d'un hacheur 4 quadrants ;; $(2\alpha-1)V$ ;; $\alpha V$ ;; $(1-\alpha)V$ ;; $2\alpha V$ ;; Nulle pour $\alpha=\frac12$.
Ondulation du courant d'un hacheur série ;; $\dfrac{\alpha(1-\alpha)VT}L$ ;; $\dfrac{\alpha VT}L$ ;; $\dfrac{\alpha(1-\alpha)VL}T$ ;; $\dfrac VL$ ;; Maximale pour $\alpha=\frac12$.
Tension moyenne aux bornes d'une bobine en régime périodique ;; $0$ ;; $L\,I$ ;; $\alpha V$ ;; $V$ ;; Sinon le courant monterait sans fin.
# t1 | 1 | SysML | SysML et chaînes fonctionnelles | sii/c01-sysml.html | 0
Diagramme des cas d'utilisation ;; $\texttt{uc}$ ;; $\texttt{req}$ ;; $\texttt{bdd}$ ;; $\texttt{ibd}$ ;; use case.
Diagramme des exigences ;; $\texttt{req}$ ;; $\texttt{uc}$ ;; $\texttt{ibd}$ ;; $\texttt{stm}$ ;; requirement.
Diagramme de définition des blocs ;; $\texttt{bdd}$ ;; $\texttt{ibd}$ ;; $\texttt{uc}$ ;; $\texttt{req}$ ;; L'ibd montre l'intérieur d'un bloc et les flux.
Chaîne d'énergie ;; Alimenter, moduler, convertir, transmettre, agir ;; Acquérir, traiter, communiquer ;; Alimenter, acquérir, convertir, agir ;; Convertir, traiter, transmettre, agir ;; « Moduler » s'appelle aussi « distribuer ».
# t2 | 1 | Cinématique | Cinématique et transmetteurs | sii/c03-cinematique.html | 0
Vitesse par changement de point ;; $\vec V_B=\vec V_A+\overrightarrow{BA}\wedge\vec\Omega$ ;; $\vec V_B=\vec V_A+\overrightarrow{AB}\wedge\vec\Omega$ ;; $\vec V_B=\vec V_A+\overrightarrow{BA}\cdot\vec\Omega$ ;; $\vec V_B=\vec V_A+\vec\Omega$ ;; BABAR.
Composition des vitesses ;; $\vec V_{2/0}=\vec V_{2/1}+\vec V_{1/0}$ ;; $\vec V_{2/0}=\vec V_{2/1}-\vec V_{1/0}$ ;; $\vec V_{2/0}=\vec V_{0/1}+\vec V_{1/2}$ ;; $\vec V_{2/0}=\vec V_{2/1}\wedge\vec V_{1/0}$ ;; Chasles avec les indices.
Diamètre primitif d'une roue dentée ;; $D=mZ$ ;; $D=\dfrac mZ$ ;; $D=\dfrac Zm$ ;; $D=\pi mZ$ ;; $m$ : module. $Z$ : nombre de dents.
Rapport d'un engrenage extérieur ;; $\dfrac{\omega_s}{\omega_e}=-\dfrac{Z_e}{Z_s}$ ;; $\dfrac{\omega_s}{\omega_e}=-\dfrac{Z_s}{Z_e}$ ;; $\dfrac{\omega_s}{\omega_e}=+\dfrac{Z_e}{Z_s}$ ;; $\dfrac{\omega_s}{\omega_e}=-Z_eZ_s$ ;; Une petite roue qui mène une grande : on ralentit, et le sens change.
Rapport d'un train d'engrenages simple ;; $(-1)^n\dfrac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$ ;; $(-1)^n\dfrac{\prod Z_{\text{menées}}}{\prod Z_{\text{menantes}}}$ ;; $\dfrac{\sum Z_{\text{menantes}}}{\sum Z_{\text{menées}}}$ ;; $(-1)^n\prod Z$ ;; $n$ : nombre de contacts extérieurs.
Entraxe d'un engrenage extérieur ;; $\dfrac{m(Z_1+Z_2)}2$ ;; $m(Z_1+Z_2)$ ;; $\dfrac{m(Z_2-Z_1)}2$ ;; $\dfrac{Z_1+Z_2}{2m}$ ;; Somme des deux rayons.
Pignon-crémaillère ;; $V=R\,\omega$ ;; $V=\dfrac\omega R$ ;; $V=2\pi R\,\omega$ ;; $V=\dfrac p{2\pi}\omega$ ;; $R$ : rayon primitif du pignon.
Système vis-écrou ;; $V=\dfrac p{2\pi}\omega$ ;; $V=p\,\omega$ ;; $V=R\,\omega$ ;; $V=\dfrac{2\pi}p\omega$ ;; Un tour fait avancer d'un pas.
Couple à la sortie d'un réducteur ($r=\omega_s/\omega_e$) ;; $C_s=\dfrac{\eta\,C_e}r$ ;; $C_s=\eta\,r\,C_e$ ;; $C_s=\dfrac{r\,C_e}\eta$ ;; $C_s=C_e$ ;; On perd en vitesse, on gagne en couple.
# t3 | 1 | SLCI | Systèmes asservis | sii/c06-slci.html | 0
FTBF avec chaîne directe $D$ et retour $R$ ;; $\dfrac D{1+DR}$ ;; $\dfrac D{1-DR}$ ;; $\dfrac R{1+DR}$ ;; $D\,R$ ;; $DR$ est la boucle ouverte. Retour soustrait.
Premier ordre ;; $\dfrac K{1+\tau p}$ ;; $\dfrac K{1-\tau p}$ ;; $\dfrac{K\tau}{p}$ ;; $\dfrac K{1+p^2}$ ;; $K$ : gain. $\tau$ : constante de temps.
Deuxième ordre ;; $\dfrac K{1+\frac{2z}{\omega_0}p+\frac{p^2}{\omega_0^2}}$ ;; $\dfrac K{1+\frac z{\omega_0}p+p^2}$ ;; $\dfrac K{1+\frac{2z}{\omega_0}p}$ ;; $\dfrac K{1+2z\omega_0p+\omega_0^2p^2}$ ;; $z$ : amortissement. $\omega_0$ : pulsation propre.
Premier ordre : valeur à $t=\tau$ ;; 63 % de la valeur finale ;; 95 % de la valeur finale ;; 50 % de la valeur finale ;; 37 % de la valeur finale ;; $1-e^{-1}$.
Premier ordre : temps de réponse à 5 % ;; $3\tau$ ;; $\tau$ ;; $5\tau$ ;; $2\tau$ ;; $1-e^{-3}=0{,}95$.
Deuxième ordre le plus rapide à 5 % ;; $z\approx0{,}69$ ;; $z=1$ ;; $z=0$ ;; $z\approx0{,}4$ ;; Un petit dépassement de 5 %.
Deuxième ordre : pas de dépassement si ;; $z\ge1$ ;; $z\lt1$ ;; $z=0$ ;; $z\lt0{,}7$ ;; En dessous de 1, ça oscille.
Laplace de la dérivée (conditions initiales nulles) ;; $p\,F(p)$ ;; $\dfrac{F(p)}p$ ;; $F'(p)$ ;; $p+F(p)$ ;; Diviser par $p$ : intégrer.
Laplace d'un échelon unité ;; $\dfrac1p$ ;; $1$ ;; $\dfrac1{p^2}$ ;; $p$ ;; Rampe : $\frac1{p^2}$. Impulsion : 1.
Théorème de la valeur finale ;; $\displaystyle\lim_{t\to\infty}f=\lim_{p\to0}pF(p)$ ;; $\displaystyle\lim_{t\to\infty}f=\lim_{p\to\infty}pF(p)$ ;; $\displaystyle\lim_{t\to\infty}f=\lim_{p\to0}F(p)$ ;; $\displaystyle\lim_{t\to\infty}f=F(0)$ ;; Temps infini : $p$ vers 0. Ne pas oublier le $p$.
Les 3 critères de performance ;; Stabilité, rapidité, précision ;; Gain, phase, retard ;; Vitesse, force, puissance ;; Entrée, sortie, retour ;; La stabilité d'abord.
Une intégration dans la boucle ouverte ;; Annule l'erreur pour un échelon ;; Rend le système plus stable ;; Supprime la boucle ;; Double l'erreur ;; Classe 1.
# t4 | 1 | Statique | Statique et matériaux | sii/c08-statique.html | 0
Principe fondamental de la statique ;; $\sum\vec F=\vec0$ et $\sum\vec M_A=\vec0$ ;; $\sum\vec F=\vec0$ seulement ;; $\sum\vec F=m\vec a$ ;; $\sum\vec M_A=\vec0$ seulement ;; 6 équations dans l'espace, 3 dans un plan.
Solide soumis à 2 forces ;; Même droite, même norme, sens opposés ;; Forces parallèles quelconques ;; Forces perpendiculaires ;; Forces égales ;; La droite qui passe par les deux points.
Solide soumis à 3 forces non parallèles ;; Elles sont concourantes et de somme nulle ;; Elles sont égales ;; Elles sont perpendiculaires ;; Elles sont alignées ;; D'où la méthode graphique.
Loi de Coulomb à l'adhérence ;; $T\le\mu N$ ;; $T\ge\mu N$ ;; $N\le\mu T$ ;; $T=N$ ;; Égalité à la limite du glissement.
Lien entre $\mu$ et l'angle de frottement ;; $\mu=\tan\varphi$ ;; $\mu=\sin\varphi$ ;; $\mu=\cos\varphi$ ;; $\mu=\varphi$ ;; $\tan\varphi=T/N$.
Masse volumique de l'acier ;; 7800 kg/m³ ;; 2700 kg/m³ ;; 1000 kg/m³ ;; 11300 kg/m³ ;; Aluminium : 2700. Eau : 1000.
Force d'un vérin ;; $F=p\,S$ ;; $F=\dfrac pS$ ;; $F=\dfrac Sp$ ;; $F=p\,V$ ;; Pression fois surface.
`;
