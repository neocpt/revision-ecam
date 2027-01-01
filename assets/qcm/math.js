/* QCM « par cœur » : maths. Même format que phys.js. */
(window.QCM = window.QCM || {}).math = String.raw`
# m1 | 2 | Ch1 | Développements limités et équivalents | aem2-mathematiques/ch1-analyse-asymptotique.html | 1
DL de $e^x$ à l'ordre 3 ;; $1+x+\dfrac{x^2}2+\dfrac{x^3}6$ ;; $1+x+\dfrac{x^2}2+\dfrac{x^3}3$ ;; $1-x+\dfrac{x^2}2-\dfrac{x^3}6$ ;; $x+\dfrac{x^2}2+\dfrac{x^3}6$ ;; On divise par les factorielles : 2! = 2, 3! = 6.
DL de $\cos x$ à l'ordre 4 ;; $1-\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $1+\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $1-\dfrac{x^2}2+\dfrac{x^4}4$ ;; $x-\dfrac{x^3}6$ ;; Fonction paire : puissances paires. Signes alternés.
DL de $\sin x$ à l'ordre 5 ;; $x-\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $x+\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $x-\dfrac{x^3}3+\dfrac{x^5}5$ ;; $1-\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; Impaire, signes alternés, factorielles.
DL de $\operatorname{ch}x$ à l'ordre 4 ;; $1+\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $1-\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $x+\dfrac{x^3}6$ ;; $1+\dfrac{x^2}2+\dfrac{x^4}4$ ;; Comme $\cos$, mais que des signes plus.
DL de $\operatorname{sh}x$ à l'ordre 5 ;; $x+\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $x-\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $1+\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $x+\dfrac{x^3}3+\dfrac{x^5}5$ ;; Comme $\sin$, mais que des signes plus.
DL de $\tan x$ à l'ordre 5 ;; $x+\dfrac{x^3}3+\dfrac{2x^5}{15}$ ;; $x-\dfrac{x^3}3+\dfrac{2x^5}{15}$ ;; $x-\dfrac{x^3}3+\dfrac{x^5}5$ ;; $x+\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $\tan$ monte plus vite que $x$ : signe plus.
DL de $\arctan x$ à l'ordre 5 ;; $x-\dfrac{x^3}3+\dfrac{x^5}5$ ;; $x+\dfrac{x^3}3+\dfrac{x^5}5$ ;; $x-\dfrac{x^3}6+\dfrac{x^5}{120}$ ;; $1-x^2+x^4$ ;; Pas de factorielle. C'est la primitive de $\frac1{1+x^2}$.
DL de $\ln(1+x)$ à l'ordre 3 ;; $x-\dfrac{x^2}2+\dfrac{x^3}3$ ;; $x-\dfrac{x^2}2+\dfrac{x^3}6$ ;; $x+\dfrac{x^2}2+\dfrac{x^3}3$ ;; $1-x+x^2-x^3$ ;; Pas de factorielle : 2, 3, 4…
DL de $\ln(1-x)$ à l'ordre 3 ;; $-x-\dfrac{x^2}2-\dfrac{x^3}3$ ;; $-x+\dfrac{x^2}2-\dfrac{x^3}3$ ;; $x+\dfrac{x^2}2+\dfrac{x^3}3$ ;; $x-\dfrac{x^2}2+\dfrac{x^3}3$ ;; Que des signes moins.
DL de $\dfrac1{1-x}$ à l'ordre 3 ;; $1+x+x^2+x^3$ ;; $1-x+x^2-x^3$ ;; $1+x+\dfrac{x^2}2+\dfrac{x^3}6$ ;; $1+2x+3x^2+4x^3$ ;; La somme géométrique.
DL de $\dfrac1{1+x}$ à l'ordre 3 ;; $1-x+x^2-x^3$ ;; $1+x+x^2+x^3$ ;; $1-x+\dfrac{x^2}2-\dfrac{x^3}3$ ;; $x-\dfrac{x^2}2+\dfrac{x^3}3$ ;; On remplace $x$ par $-x$ dans la somme géométrique.
DL de $\dfrac1{1+x^2}$ à l'ordre 4 ;; $1-x^2+x^4$ ;; $1+x^2+x^4$ ;; $1-\dfrac{x^2}2+\dfrac{x^4}{24}$ ;; $1-x+x^2$ ;; On remplace $x$ par $x^2$ dans $\frac1{1+x}$.
DL de $\sqrt{1+x}$ à l'ordre 2 ;; $1+\dfrac x2-\dfrac{x^2}8$ ;; $1+\dfrac x2+\dfrac{x^2}8$ ;; $1+\dfrac x2-\dfrac{x^2}4$ ;; $1-\dfrac x2+\dfrac{3x^2}8$ ;; $(1+x)^\alpha$ avec $\alpha=\frac12$.
DL de $\dfrac1{\sqrt{1+x}}$ à l'ordre 2 ;; $1-\dfrac x2+\dfrac{3x^2}8$ ;; $1+\dfrac x2-\dfrac{x^2}8$ ;; $1-\dfrac x2-\dfrac{x^2}8$ ;; $1+\dfrac x2+\dfrac{3x^2}8$ ;; $(1+x)^\alpha$ avec $\alpha=-\frac12$.
DL de $(1+x)^\alpha$ à l'ordre 2 ;; $1+\alpha x+\dfrac{\alpha(\alpha-1)}2x^2$ ;; $1+\alpha x+\dfrac{\alpha^2}2x^2$ ;; $1+\alpha x+\alpha(\alpha-1)x^2$ ;; $1+x+\dfrac{\alpha(\alpha-1)}2x^2$ ;; Comme la formule du binôme.
Équivalent de $1-\cos x$ en 0 ;; $\dfrac{x^2}2$ ;; $x$ ;; $x^2$ ;; $-\dfrac{x^2}2$ ;; Il vient du DL de $\cos$.
Équivalent de $e^x-1$ en 0 ;; $x$ ;; $1$ ;; $\dfrac{x^2}2$ ;; $e^x$ ;; Même chose pour $\sin$, $\tan$, $\ln(1+x)$, $\operatorname{sh}$, $\arctan$.
Équivalent de $(1+x)^\alpha-1$ en 0 ;; $\alpha x$ ;; $x^\alpha$ ;; $\alpha$ ;; $\dfrac x\alpha$ ;; Exemple : $\sqrt{1+x}-1\sim\frac x2$.
$u_n\sim v_n$ veut dire ;; $\dfrac{u_n}{v_n}\to1$ ;; $u_n-v_n\to0$ ;; $\dfrac{u_n}{v_n}\to0$ ;; $u_n=v_n$ ;; Le rapport, pas la différence.
$u_n=o(v_n)$ veut dire ;; $\dfrac{u_n}{v_n}\to0$ ;; $\dfrac{u_n}{v_n}\to1$ ;; $u_n\to0$ ;; $\dfrac{v_n}{u_n}\to0$ ;; $u_n$ est négligeable devant $v_n$.
Opération interdite avec les équivalents ;; L'addition ;; Le produit ;; L'inverse ;; La puissance fixe ;; On repasse par les DL. Composer est interdit aussi.
Croissances comparées en $+\infty$, du plus petit au plus grand ;; $\ln x,\ x^a,\ e^x$ ;; $x^a,\ \ln x,\ e^x$ ;; $e^x,\ x^a,\ \ln x$ ;; $\ln x,\ e^x,\ x^a$ ;; L'exponentielle gagne toujours, le logarithme perd toujours.
Suites, de la plus petite à la plus grande ($a>1$) ;; $a^n,\ n!,\ n^n$ ;; $n!,\ a^n,\ n^n$ ;; $n^n,\ n!,\ a^n$ ;; $a^n,\ n^n,\ n!$ ;; Factorielle entre les deux puissances.
Terme d'ordre $n$ de Taylor-Young en $a$ ;; $\dfrac{f^{(n)}(a)}{n!}(x-a)^n$ ;; $f^{(n)}(a)(x-a)^n$ ;; $\dfrac{f^{(n)}(a)}{n}(x-a)^n$ ;; $\dfrac{f^{(n)}(x)}{n!}a^n$ ;; La dérivée, divisée par la factorielle.
DL en $+\infty$ : on pose ;; $h=\dfrac1x$ ;; $h=x-1$ ;; $h=x$ ;; $h=e^x$ ;; Pour que $h\to0$.
# m2 | 2 | Ch2 | Applications linéaires | aem2-mathematiques/ch2-applications-lineaires.html | 1
$f$ est linéaire si ;; $f(\lambda u+\mu v)=\lambda f(u)+\mu f(v)$ ;; $f(uv)=f(u)f(v)$ ;; $f(u+v)=f(u)f(v)$ ;; $f(\lambda u)=f(u)$ ;; Une seule ligne à vérifier.
Si $f$ est linéaire, alors $f(0)$ vaut ;; $0$ ;; $1$ ;; N'importe quoi ;; $f(1)$ ;; Si $f(0)\neq0$, elle n'est pas linéaire.
Noyau de $f$ ;; Les $x$ tels que $f(x)=0$ ;; Les $f(x)$ ;; Les $x$ tels que $f(x)=x$ ;; Le vecteur nul seulement ;; Dans l'espace de départ.
Image de $f$ ;; L'ensemble des $f(x)$ ;; Les $x$ tels que $f(x)=0$ ;; Tout l'espace de départ ;; Les $x$ tels que $f(x)=x$ ;; Dans l'espace d'arrivée.
$f$ linéaire est injective si et seulement si ;; $\operatorname{Ker}f=\{0\}$ ;; $\operatorname{Im}f=F$ ;; $\operatorname{Ker}f=E$ ;; $\operatorname{Im}f=\{0\}$ ;; Noyau pour injective, image pour surjective.
$f:E\to F$ est surjective si et seulement si ;; $\operatorname{Im}f=F$ ;; $\operatorname{Ker}f=\{0\}$ ;; $\operatorname{Im}f=E$ ;; $\operatorname{Ker}f=F$ ;; Tout l'espace d'arrivée est atteint.
Une base est une famille ;; Libre et génératrice ;; Libre seulement ;; Génératrice seulement ;; Liée et génératrice ;; Ni trop, ni trop peu de vecteurs.
Famille libre : $\sum\lambda_iv_i=0$ entraîne ;; Tous les $\lambda_i$ nuls ;; Un seul $\lambda_i$ nul ;; Tous les $v_i$ nuls ;; $\sum\lambda_i=0$ ;; Aucun vecteur n'est combinaison des autres.
Dimension de $\mathbb R_n[X]$ ;; $n+1$ ;; $n$ ;; $n-1$ ;; $2n$ ;; Base : $1, X,\dots,X^n$.
$F\oplus G=E$ veut dire ;; $F\cap G=\{0\}$ et $F+G=E$ ;; $F\cup G=E$ ;; $F\cap G=E$ ;; $F+G=\{0\}$ ;; Chaque vecteur se découpe d'une seule façon.
Une projection $p$ vérifie ;; $p\circ p=p$ ;; $p\circ p=\mathrm{id}$ ;; $p\circ p=0$ ;; $p\circ p=-p$ ;; Projeter deux fois ne change rien. Une symétrie donne l'identité.
Un endomorphisme, c'est ;; Une application linéaire de $E$ dans $E$ ;; Une application bijective ;; Une application de $E$ dans $\mathbb R$ ;; Une application constante ;; Bijectif en plus : automorphisme.
# m3 | 2 | Ch3 | Matrices et applications linéaires | aem2-mathematiques/ch3-matrices-applications-lineaires.html | 1
Théorème du rang ($f:E\to F$) ;; $\dim E=\dim\operatorname{Ker}f+\operatorname{rg}f$ ;; $\dim F=\dim\operatorname{Ker}f+\operatorname{rg}f$ ;; $\dim E=\dim\operatorname{Ker}f-\operatorname{rg}f$ ;; $\dim E=\dim F$ ;; C'est la dimension de l'espace de départ.
Rang d'une famille ;; $\dim\operatorname{Vect}(v_1,\dots,v_p)$ ;; Le nombre de vecteurs ;; $\dim E$ ;; Le nombre de vecteurs nuls ;; Il vaut $p$ si la famille est libre.
Colonnes de la matrice de $f$ ;; Les images des vecteurs de la base de départ ;; Les vecteurs de la base d'arrivée ;; Les vecteurs du noyau ;; Les valeurs propres ;; Première colonne : $f(e_1)$.
Matrice de passage $P$ de $\mathcal B$ à $\mathcal B'$ ;; Nouveaux vecteurs en colonnes, dans l'ancienne base ;; Anciens vecteurs en colonnes, dans la nouvelle base ;; Nouveaux vecteurs en lignes ;; Images par $f$ de la base ;; On lit les nouveaux vecteurs dans les colonnes.
Matrice de $f$ dans la nouvelle base ;; $P^{-1}AP$ ;; $PAP^{-1}$ ;; $PA$ ;; $P^{-1}A$ ;; L'inverse est à gauche.
Coordonnées : lien entre anciennes $X$ et nouvelles $X'$ ;; $X=PX'$ ;; $X'=PX$ ;; $X=P^{-1}X'$ ;; $X=AX'$ ;; $P$ donne les anciennes en fonction des nouvelles.
Si $A=PDP^{-1}$, alors $A^n$ vaut ;; $PD^nP^{-1}$ ;; $P^nD^nP^{-n}$ ;; $nPDP^{-1}$ ;; $D^n$ ;; Les $P^{-1}P$ du milieu se simplifient.
$A$ carrée de taille $n$ est inversible si ;; $\det A\neq0$ ;; $\det A=0$ ;; $\operatorname{tr}A\neq0$ ;; $A$ est symétrique ;; Équivalent à $\operatorname{rg}A=n$.
Entre deux espaces de même dimension finie, $f$ injective entraîne ;; $f$ bijective ;; $f$ nulle ;; $f$ diagonalisable ;; Rien de plus ;; C'est le théorème du rang.
Deux matrices semblables ont ;; Même trace, même déterminant ;; Les mêmes coefficients ;; Les mêmes vecteurs propres ;; Toujours la forme diagonale ;; Et le même polynôme caractéristique.
Matrice de $g\circ f$ ;; $M_g\,M_f$ ;; $M_f\,M_g$ ;; $M_f+M_g$ ;; $M_g^{-1}M_f$ ;; Même ordre que la composée.
# m4 | 2 | Ch4 | Courbes paramétrées | aem2-mathematiques/ch4-courbes-parametrees.html | 1
Point singulier (stationnaire) ;; $x'(t)=0$ et $y'(t)=0$ ;; $x'(t)=0$ seulement ;; $x(t)=y(t)=0$ ;; $y'(t)=0$ seulement ;; Le vecteur vitesse est nul.
Tangente horizontale ;; $y'=0$ et $x'\neq0$ ;; $x'=0$ et $y'\neq0$ ;; $x'=y'$ ;; $y=0$ ;; $y$ ne bouge plus, $x$ avance.
Tangente verticale ;; $x'=0$ et $y'\neq0$ ;; $y'=0$ et $x'\neq0$ ;; $x'=-y'$ ;; $x=0$ ;; $x$ ne bouge plus, $y$ avance.
$x$ paire et $y$ impaire : symétrie ;; Par rapport à $(Ox)$ ;; Par rapport à $(Oy)$ ;; Par rapport à $O$ ;; Aucune ;; $x$ garde sa valeur, $y$ change de signe.
$x$ impaire et $y$ paire : symétrie ;; Par rapport à $(Oy)$ ;; Par rapport à $(Ox)$ ;; Par rapport à $O$ ;; Par rapport à $y=x$ ;; $y$ garde sa valeur, $x$ change de signe.
$x$ et $y$ impaires : symétrie ;; Par rapport à $O$ ;; Par rapport à $(Ox)$ ;; Par rapport à $(Oy)$ ;; Aucune ;; Les deux changent de signe.
$x$ et $y$ paires ;; La courbe repasse par les mêmes points ;; Symétrie par rapport à $O$ ;; Symétrie par rapport à $(Ox)$ ;; Symétrie par rapport à $(Oy)$ ;; $M(-t)=M(t)$ : on étudie seulement $t\ge0$.
$p$ impair, $q$ pair ;; Point ordinaire ;; Point d'inflexion ;; Rebroussement de 1re espèce ;; Rebroussement de 2e espèce ;; Exemple : $p=1$, $q=2$.
$p$ impair, $q$ impair ;; Point d'inflexion ;; Point ordinaire ;; Rebroussement de 1re espèce ;; Rebroussement de 2e espèce ;; La courbe traverse sa tangente. Exemple : $p=1$, $q=3$.
$p$ pair, $q$ impair ;; Rebroussement de 1re espèce ;; Rebroussement de 2e espèce ;; Point d'inflexion ;; Point ordinaire ;; $p$ pair : on fait demi-tour. Exemple : $p=2$, $q=3$.
$p$ pair, $q$ pair ;; Rebroussement de 2e espèce ;; Rebroussement de 1re espèce ;; Point d'inflexion ;; Point ordinaire ;; Demi-tour du même côté de la tangente.
$y(t)\to\ell$ et $x(t)\to\pm\infty$ ;; Asymptote horizontale $y=\ell$ ;; Asymptote verticale $x=\ell$ ;; Asymptote oblique ;; Point singulier ;; $y$ se fixe, $x$ part au loin.
Coefficient $a$ de l'asymptote oblique $y=ax+b$ ;; $\lim\dfrac{y(t)}{x(t)}$ ;; $\lim(y(t)-x(t))$ ;; $\lim\dfrac{x(t)}{y(t)}$ ;; $\lim\dfrac{y'(t)}{t}$ ;; Ensuite $b=\lim(y-ax)$.
Si $\dfrac yx\to0$ avec $x\to\pm\infty$ et $y\to\pm\infty$ ;; Branche parabolique de direction $(Ox)$ ;; Branche parabolique de direction $(Oy)$ ;; Asymptote $y=0$ ;; Asymptote $x=0$ ;; $x$ va beaucoup plus vite que $y$.
Un point double, c'est ;; $M(t)=M(u)$ avec $t\neq u$ ;; $M'(t)=\vec0$ ;; $x(t)=y(t)$ ;; $M(t)=O$ ;; La courbe se recoupe.
# m5 | 2 | Ch5 | Valeurs propres | aem2-mathematiques/ch5-valeurs-propres.html | 1
$X$ est vecteur propre de $A$ si ;; $AX=\lambda X$ avec $X\neq0$ ;; $AX=0$ ;; $AX=X+\lambda$ ;; $AX=\lambda X$, $X=0$ permis ;; Le vecteur nul n'est jamais un vecteur propre.
Polynôme caractéristique (notation du cours) ;; $\det(A-XI_n)$ ;; $\det(A)-X$ ;; $\det(AX)$ ;; $\operatorname{tr}(A-XI_n)$ ;; Ses racines sont les valeurs propres.
Somme des valeurs propres ;; $\operatorname{tr}A$ ;; $\det A$ ;; $\operatorname{rg}A$ ;; $n$ ;; Avec les multiplicités. Parfait pour vérifier.
Produit des valeurs propres ;; $\det A$ ;; $\operatorname{tr}A$ ;; $\operatorname{rg}A$ ;; $0$ ;; Avec les multiplicités.
Valeurs propres d'une matrice triangulaire ;; Les éléments de la diagonale ;; Les éléments de la 1re ligne ;; Toutes nulles ;; Toutes égales à 1 ;; Aucun calcul à faire.
Sous-espace propre associé à $\lambda$ ;; $\ker(A-\lambda I)$ ;; $\operatorname{Im}(A-\lambda I)$ ;; $\ker A$ ;; $\ker(A+\lambda I)$ ;; On résout $(A-\lambda I)X=0$.
$n$ valeurs propres distinctes (taille $n$) ;; $A$ est diagonalisable ;; $A$ est inversible ;; $A$ est symétrique ;; On ne peut rien dire ;; Condition suffisante, pas nécessaire.
$\det(A)=0$ veut dire ;; $0$ est valeur propre ;; $1$ est valeur propre ;; $A=0$ ;; $A$ est diagonalisable ;; Le produit des valeurs propres est nul.
Si $D=P^{-1}AP$ est diagonale, les colonnes de $P$ sont ;; Les vecteurs propres ;; Les valeurs propres ;; Les lignes de $A$ ;; Les images de la base ;; Dans le même ordre que les $\lambda$ dans $D$.
Polynôme caractéristique d'une matrice $2\times2$ ;; $X^2-\operatorname{tr}(A)X+\det A$ ;; $X^2+\operatorname{tr}(A)X+\det A$ ;; $X^2-\det(A)X+\operatorname{tr}A$ ;; $X^2-\operatorname{tr}(A)X-\det A$ ;; Moins la somme, plus le produit.
Déterminant de $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ ;; $ad-bc$ ;; $ad+bc$ ;; $ab-cd$ ;; $ac-bd$ ;; Produit en descendant, moins produit en montant.
Inverse de $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ ;; $\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ ;; $\dfrac1{ad-bc}\begin{pmatrix}a&-b\\-c&d\end{pmatrix}$ ;; $\dfrac1{ad-bc}\begin{pmatrix}d&b\\c&a\end{pmatrix}$ ;; $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ ;; On échange $a$ et $d$, on change le signe de $b$ et $c$.
# m6 | 2 | Ch6 | Réduction des endomorphismes | aem2-mathematiques/ch6-reduction-endomorphismes.html | 1
Encadrement de $\dim E_\lambda$ ($m$ = multiplicité) ;; $1\le\dim E_\lambda\le m$ ;; $0\le\dim E_\lambda\le1$ ;; $\dim E_\lambda=m$ toujours ;; $\dim E_\lambda\ge m$ ;; Racine simple : la dimension vaut 1.
$f$ diagonalisable si et seulement si ;; $\chi$ scindé et $\dim E_\lambda=m(\lambda)$ pour tout $\lambda$ ;; $\chi$ scindé ;; $f$ bijective ;; $\det f\neq0$ ;; Il faut assez de vecteurs propres.
$f$ trigonalisable si et seulement si ;; $\chi$ est scindé ;; $\chi$ a des racines simples ;; $f$ est bijective ;; $\operatorname{tr}f=0$ ;; Toujours vrai sur $\mathbb C$.
$\chi$ scindé à racines simples entraîne ;; Diagonalisable ;; Seulement trigonalisable ;; Nilpotent ;; Non inversible ;; Chaque sous-espace propre est une droite.
Dimension de $E_\lambda$ avec le rang (taille $n$) ;; $n-\operatorname{rg}(A-\lambda I)$ ;; $\operatorname{rg}(A-\lambda I)$ ;; $n-\operatorname{rg}A$ ;; $n-\lambda$ ;; C'est le théorème du rang.
Matrice symétrique réelle ;; Toujours diagonalisable ;; Jamais diagonalisable ;; Toujours inversible ;; Toujours nilpotente ;; À reconnaître avant tout calcul.
Une matrice avec $\lambda$ comme seule valeur propre est diagonalisable si ;; $A=\lambda I$ ;; $\lambda\neq0$ ;; $\det A=1$ ;; Toujours ;; Sinon il manque des vecteurs propres.
Matrice nilpotente ;; $N^k=0$ pour un certain $k$ ;; $N^2=N$ ;; $N^2=I$ ;; $\det N=1$ ;; Sa seule valeur propre est 0.
# m7 | 2 | Ch7 | Systèmes différentiels | aem2-mathematiques/ch7-systemes-differentiels.html | 1
Solution de $X'=AX$ avec $X(0)=X_0$ ;; $\exp(tA)\,X_0$ ;; $X_0\,e^t$ ;; $tA\,X_0$ ;; $\exp(A)\,X_0$ ;; Comme $x'=ax$, qui donne $e^{at}x_0$.
Si $AV=\lambda V$, une solution de $X'=AX$ est ;; $e^{\lambda t}V$ ;; $\lambda tV$ ;; $e^{t}V$ ;; $e^{-\lambda t}V$ ;; Une solution par vecteur propre.
Solution générale si $A$ est diagonalisable (3×3) ;; $c_1e^{\lambda_1t}V_1+c_2e^{\lambda_2t}V_2+c_3e^{\lambda_3t}V_3$ ;; $c_1V_1+c_2V_2+c_3V_3$ ;; $e^{\lambda_1\lambda_2\lambda_3t}(V_1+V_2+V_3)$ ;; $c_1e^{\lambda_1t}+c_2e^{\lambda_2t}+c_3e^{\lambda_3t}$ ;; Il faut les vecteurs, pas seulement les exponentielles.
Définition de $\exp(A)$ ;; $\displaystyle\sum_{k\ge0}\dfrac{A^k}{k!}$ ;; $\displaystyle\sum_{k\ge0}A^k$ ;; L'exponentielle de chaque coefficient ;; $\displaystyle\sum_{k\ge1}\dfrac{A^k}k$ ;; Coefficient par coefficient : vrai seulement pour une matrice diagonale, sur la diagonale.
$\exp(A+B)=\exp(A)\exp(B)$ si ;; $AB=BA$ ;; Toujours ;; $A=B^{-1}$ seulement ;; $A$ et $B$ inversibles ;; Il faut que les matrices commutent.
Inverse de $\exp(A)$ ;; $\exp(-A)$ ;; $\exp(A^{-1})$ ;; $-\exp(A)$ ;; Elle n'existe pas toujours ;; Une exponentielle est toujours inversible.
Décomposition de Dunford ;; $A=\Delta+N$, $\Delta$ diagonalisable, $N$ nilpotente, $\Delta N=N\Delta$ ;; $A=\Delta N$, $\Delta$ diagonale, $N$ nilpotente ;; $A=\Delta+N$, $\Delta$ et $N$ nilpotentes ;; $A=P\Delta P^{-1}$ ;; Ne pas oublier : les deux commutent.
Changement de variable pour résoudre $X'=AX$ ;; $X=PY$, donc $Y'=P^{-1}AP\,Y$ ;; $X=P^{-1}Y$, donc $Y'=AY$ ;; $X=Y+P$ ;; $X=AY$ ;; On résout $Y$ de bas en haut, puis on revient à $X$.
Solution particulière si $B$ est constant et $A$ inversible ;; $X_p$ tel que $AX_p=-B$ ;; $X_p=B$ ;; $X_p$ tel que $AX_p=B$ ;; $X_p=tB$ ;; On écrit $X_p'=0=AX_p+B$.
Solutions de $y'=ay$ ;; $Ce^{at}$ ;; $Ce^{-at}$ ;; $at+C$ ;; $e^{at}+C$ ;; La base de tout le chapitre.
Solution de $y'=\lambda y+ce^{\lambda t}$ ;; $(ct+k)e^{\lambda t}$ ;; $ke^{\lambda t}+c$ ;; $(c+k)e^{\lambda t}$ ;; $\dfrac c\lambda e^{\lambda t}+k$ ;; C'est de là que vient le $t$ quand on trigonalise.
$ay''+by'+cy=0$, deux racines réelles $r_1\neq r_2$ ;; $\alpha e^{r_1t}+\beta e^{r_2t}$ ;; $(\alpha t+\beta)e^{r_1t}$ ;; $\alpha\cos r_1t+\beta\sin r_2t$ ;; $\alpha r_1t+\beta r_2t$ ;; Discriminant positif.
$ay''+by'+cy=0$, racine double $r$ ;; $(\alpha t+\beta)e^{rt}$ ;; $\alpha e^{rt}+\beta e^{-rt}$ ;; $\alpha e^{rt}$ ;; $\alpha\cos rt+\beta\sin rt$ ;; Discriminant nul : un $t$ apparaît.
$ay''+by'+cy=0$, racines $u\pm iv$ ;; $e^{ut}(\alpha\cos vt+\beta\sin vt)$ ;; $e^{vt}(\alpha\cos ut+\beta\sin ut)$ ;; $\alpha e^{ut}+\beta e^{vt}$ ;; $(\alpha t+\beta)e^{ut}$ ;; Partie réelle dans l'exponentielle, partie imaginaire dans cos et sin.
Dimension de l'espace des solutions de $X'=AX$ (taille $n$) ;; $n$ ;; $1$ ;; $2n$ ;; $n-1$ ;; Il faut $n$ constantes.
Bloc $T=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ : $\exp(tT)$ vaut ;; $e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$ ;; $e^{\lambda t}\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ;; $\begin{pmatrix}e^{\lambda t}&e^t\\0&e^{\lambda t}\end{pmatrix}$ ;; $e^{\lambda t}\begin{pmatrix}1&0\\0&1\end{pmatrix}$ ;; $T=\lambda I+N$ avec $N^2=0$.
# ma | 1 | Trigo | Trigonométrie | maths/trigonometrie-fonctions.html | 0
$\cos^2x+\sin^2x$ ;; $1$ ;; $0$ ;; $2$ ;; $\cos2x$ ;; Pythagore sur le cercle.
$\cos(a+b)$ ;; $\cos a\cos b-\sin a\sin b$ ;; $\cos a\cos b+\sin a\sin b$ ;; $\sin a\cos b+\cos a\sin b$ ;; $\cos a+\cos b$ ;; Cos est « raciste et menteur » : cos cos, sin sin, signe changé.
$\sin(a+b)$ ;; $\sin a\cos b+\cos a\sin b$ ;; $\sin a\cos b-\cos a\sin b$ ;; $\sin a\sin b+\cos a\cos b$ ;; $\sin a+\sin b$ ;; Sin mélange et garde le signe.
$\cos2x$ ;; $2\cos^2x-1$ ;; $2\cos^2x+1$ ;; $2\cos x$ ;; $1-\sin^2x$ ;; Aussi $1-2\sin^2x$ et $\cos^2x-\sin^2x$.
$\sin2x$ ;; $2\sin x\cos x$ ;; $2\sin x$ ;; $\sin^2x-\cos^2x$ ;; $\sin x\cos x$ ;; $\sin(a+b)$ avec $a=b$.
$\cos^2x$ linéarisé ;; $\dfrac{1+\cos2x}2$ ;; $\dfrac{1-\cos2x}2$ ;; $\dfrac{1+\cos x}2$ ;; $\dfrac{1+\sin2x}2$ ;; Pour $\sin^2$, on met un moins.
$\sin^2x$ linéarisé ;; $\dfrac{1-\cos2x}2$ ;; $\dfrac{1+\cos2x}2$ ;; $\dfrac{1-\sin2x}2$ ;; $1-\cos2x$ ;; En $x=0$, on doit trouver 0.
$\cos\dfrac\pi3$ ;; $\dfrac12$ ;; $\dfrac{\sqrt3}2$ ;; $\dfrac{\sqrt2}2$ ;; $0$ ;; 60° : petit cosinus.
$\cos\dfrac\pi6$ ;; $\dfrac{\sqrt3}2$ ;; $\dfrac12$ ;; $\dfrac{\sqrt2}2$ ;; $1$ ;; 30° : grand cosinus.
$\tan\dfrac\pi4$ ;; $1$ ;; $\sqrt3$ ;; $\dfrac{\sqrt2}2$ ;; $0$ ;; À 45°, sinus et cosinus sont égaux.
$\cos(\pi-x)$ ;; $-\cos x$ ;; $\cos x$ ;; $\sin x$ ;; $-\sin x$ ;; Symétrie par rapport à l'axe vertical.
$\sin\left(\dfrac\pi2-x\right)$ ;; $\cos x$ ;; $-\cos x$ ;; $\sin x$ ;; $-\sin x$ ;; Sinus et cosinus s'échangent.
$1+\tan^2x$ ;; $\dfrac1{\cos^2x}$ ;; $\dfrac1{\sin^2x}$ ;; $\cos^2x$ ;; $2\tan x$ ;; C'est aussi la dérivée de $\tan$.
# mb | 1 | Dérivées | Dérivées usuelles | maths/fonctions-usuelles.html | 0
Dérivée de $x^n$ ;; $nx^{n-1}$ ;; $nx^{n}$ ;; $\dfrac{x^{n+1}}{n+1}$ ;; $(n-1)x^{n}$ ;; L'exposant descend, puis on enlève 1.
Dérivée de $\dfrac1x$ ;; $-\dfrac1{x^2}$ ;; $\dfrac1{x^2}$ ;; $\ln|x|$ ;; $-\dfrac1x$ ;; $x^{-1}$ donne $-x^{-2}$.
Dérivée de $\sqrt x$ ;; $\dfrac1{2\sqrt x}$ ;; $\dfrac1{\sqrt x}$ ;; $2\sqrt x$ ;; $\dfrac{\sqrt x}2$ ;; $x^{1/2}$ donne $\frac12x^{-1/2}$.
Dérivée de $\ln x$ ;; $\dfrac1x$ ;; $x\ln x-x$ ;; $e^x$ ;; $-\dfrac1{x^2}$ ;; Et $\ln u$ donne $u'/u$.
Dérivée de $\cos x$ ;; $-\sin x$ ;; $\sin x$ ;; $-\cos x$ ;; $\tan x$ ;; Le moins est sur la dérivée du cosinus.
Dérivée de $\tan x$ ;; $\dfrac1{\cos^2x}$ ;; $\dfrac1{\sin^2x}$ ;; $\dfrac1{1+x^2}$ ;; $-\dfrac1{\cos^2x}$ ;; Ou $1+\tan^2x$.
Dérivée de $\arctan x$ ;; $\dfrac1{1+x^2}$ ;; $\dfrac1{1-x^2}$ ;; $\dfrac1{\sqrt{1-x^2}}$ ;; $\dfrac1{\cos^2x}$ ;; Pas de racine pour arctan.
Dérivée de $\arcsin x$ ;; $\dfrac1{\sqrt{1-x^2}}$ ;; $-\dfrac1{\sqrt{1-x^2}}$ ;; $\dfrac1{1+x^2}$ ;; $\dfrac1{\sqrt{1+x^2}}$ ;; Arccos : la même avec un moins.
Dérivée de $\operatorname{ch}x$ ;; $\operatorname{sh}x$ ;; $-\operatorname{sh}x$ ;; $\operatorname{th}x$ ;; $-\operatorname{ch}x$ ;; Pas de signe moins en hyperbolique.
Dérivée de $uv$ ;; $u'v+uv'$ ;; $u'v'$ ;; $u'v-uv'$ ;; $u'+v'$ ;; Chacun son tour.
Dérivée de $\dfrac uv$ ;; $\dfrac{u'v-uv'}{v^2}$ ;; $\dfrac{uv'-u'v}{v^2}$ ;; $\dfrac{u'}{v'}$ ;; $\dfrac{u'v+uv'}{v^2}$ ;; On commence par dériver le haut.
Dérivée de $f(g(x))$ ;; $g'(x)\,f'(g(x))$ ;; $f'(g'(x))$ ;; $f'(x)\,g'(x)$ ;; $f'(g(x))$ ;; Ne pas oublier la dérivée de l'intérieur.
Dérivée de $a^x$ ;; $\ln(a)\,a^x$ ;; $x\,a^{x-1}$ ;; $a^x$ ;; $\dfrac{a^x}{\ln a}$ ;; $a^x=e^{x\ln a}$.
$\operatorname{ch}x$ vaut ;; $\dfrac{e^x+e^{-x}}2$ ;; $\dfrac{e^x-e^{-x}}2$ ;; $e^x+e^{-x}$ ;; $\dfrac{e^{ix}+e^{-ix}}2$ ;; Le moins, c'est $\operatorname{sh}$.
$\operatorname{ch}^2x-\operatorname{sh}^2x$ ;; $1$ ;; $-1$ ;; $\operatorname{ch}2x$ ;; $0$ ;; Avec un moins, contrairement à cos et sin.
# mc | 1 | Primitives | Primitives et intégrales | maths/primitives-integrales.html | 0
Primitive de $x^n$ ($n\neq-1$) ;; $\dfrac{x^{n+1}}{n+1}$ ;; $nx^{n-1}$ ;; $\dfrac{x^n}n$ ;; $(n+1)x^{n+1}$ ;; On ajoute 1, puis on divise.
Primitive de $\dfrac1x$ ;; $\ln|x|$ ;; $-\dfrac1{x^2}$ ;; $e^x$ ;; $\dfrac1{x^2}$ ;; Ne pas oublier la valeur absolue.
Primitive de $\sin x$ ;; $-\cos x$ ;; $\cos x$ ;; $-\sin x$ ;; $\tan x$ ;; On vérifie en dérivant.
Primitive de $e^{ax}$ ;; $\dfrac{e^{ax}}a$ ;; $a\,e^{ax}$ ;; $e^{ax}$ ;; $\dfrac{e^{ax+1}}{ax+1}$ ;; On divise par $a$.
Primitive de $\dfrac1{1+x^2}$ ;; $\arctan x$ ;; $\ln(1+x^2)$ ;; $\arcsin x$ ;; $\dfrac{-1}{1+x}$ ;; Avec $a^2+x^2$ : $\frac1a\arctan\frac xa$.
Primitive de $\dfrac1{\sqrt{1-x^2}}$ ;; $\arcsin x$ ;; $\arctan x$ ;; $2\sqrt{1-x^2}$ ;; $\ln(1-x^2)$ ;; La racine, c'est arcsin.
Primitive de $\dfrac{u'}u$ ;; $\ln|u|$ ;; $\dfrac1{u^2}$ ;; $\dfrac{u^2}2$ ;; $e^u$ ;; Penser à chercher la dérivée du dénominateur.
Primitive de $u'e^u$ ;; $e^u$ ;; $u\,e^u$ ;; $\dfrac{e^u}u$ ;; $\ln|u|$ ;; L'exponentielle est sa propre primitive.
Primitive de $u'u^n$ ($n\neq-1$) ;; $\dfrac{u^{n+1}}{n+1}$ ;; $u^{n+1}$ ;; $n\,u^{n-1}$ ;; $\dfrac{u^n}n$ ;; Comme $x^n$, si $u'$ est là.
Primitive de $\ln x$ ;; $x\ln x-x$ ;; $\dfrac1x$ ;; $x\ln x$ ;; $\dfrac{(\ln x)^2}2$ ;; Par parties avec $u'=1$.
Primitive de $\dfrac1{\cos^2x}$ ;; $\tan x$ ;; $-\tan x$ ;; $\dfrac1{\sin x}$ ;; $\ln|\cos x|$ ;; C'est la dérivée de tan à l'envers.
Intégration par parties : $\displaystyle\int_a^bu'v$ ;; $\big[uv\big]_a^b-\displaystyle\int_a^buv'$ ;; $\big[uv\big]_a^b+\displaystyle\int_a^buv'$ ;; $\big[u'v'\big]_a^b-\displaystyle\int_a^buv$ ;; $\displaystyle\int_a^bu'\times\int_a^bv$ ;; Le crochet, moins l'autre intégrale.
Valeur moyenne de $f$ sur $[a,b]$ ;; $\dfrac1{b-a}\displaystyle\int_a^bf$ ;; $\displaystyle\int_a^bf$ ;; $\dfrac{f(a)+f(b)}2$ ;; $(b-a)\displaystyle\int_a^bf$ ;; L'aire divisée par la largeur.
Intégrale d'une fonction impaire sur $[-a,a]$ ;; $0$ ;; $2\displaystyle\int_0^af$ ;; $a$ ;; $f(a)$ ;; Paire : le double de $[0,a]$.
# md | 1 | Complexes | Nombres complexes | maths/nombres-complexes.html | 0
Module de $a+ib$ ;; $\sqrt{a^2+b^2}$ ;; $a^2+b^2$ ;; $\sqrt{a^2-b^2}$ ;; $a+b$ ;; Pythagore.
$z\bar z$ ;; $|z|^2$ ;; $|z|$ ;; $2\operatorname{Re}z$ ;; $z^2$ ;; Sert à enlever $i$ d'un dénominateur.
$e^{i\theta}$ ;; $\cos\theta+i\sin\theta$ ;; $\cos\theta-i\sin\theta$ ;; $\sin\theta+i\cos\theta$ ;; $i\cos\theta$ ;; Cosinus réel, sinus imaginaire.
Formule d'Euler pour $\cos\theta$ ;; $\dfrac{e^{i\theta}+e^{-i\theta}}2$ ;; $\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$ ;; $\dfrac{e^{i\theta}-e^{-i\theta}}2$ ;; $\dfrac{e^{i\theta}+e^{-i\theta}}{2i}$ ;; Le sinus a le moins et le $2i$.
Formule d'Euler pour $\sin\theta$ ;; $\dfrac{e^{i\theta}-e^{-i\theta}}{2i}$ ;; $\dfrac{e^{i\theta}+e^{-i\theta}}2$ ;; $\dfrac{e^{i\theta}-e^{-i\theta}}2$ ;; $\dfrac{e^{i\theta}+e^{-i\theta}}{2i}$ ;; Ne pas oublier le $i$.
Formule de Moivre ;; $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ ;; $(\cos\theta+i\sin\theta)^n=\cos^n\theta+i\sin^n\theta$ ;; $(\cos\theta+i\sin\theta)^n=n(\cos\theta+i\sin\theta)$ ;; $(\cos\theta+i\sin\theta)^n=\cos\theta^n+i\sin\theta^n$ ;; $(e^{i\theta})^n=e^{in\theta}$.
Argument d'un produit $zz'$ ;; $\arg z+\arg z'$ ;; $\arg z\times\arg z'$ ;; $\arg z-\arg z'$ ;; $|z||z'|$ ;; Les modules se multiplient, les arguments s'ajoutent.
Racines $n$-ièmes de l'unité ;; $e^{2ik\pi/n}$ ;; $e^{ik\pi/n}$ ;; $e^{2i\pi/k}$ ;; $\dfrac{2k\pi}n$ ;; $k$ de 0 à $n-1$, réparties sur le cercle.
$i^2$ ;; $-1$ ;; $1$ ;; $i$ ;; $-i$ ;; Et $\frac1i=-i$.
Racines de $az^2+bz+c$ si $\Delta<0$ (coefficients réels) ;; $\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$ ;; $\dfrac{-b\pm\sqrt{-\Delta}}{2a}$ ;; $\dfrac{b\pm i\sqrt{-\Delta}}{2a}$ ;; Aucune racine, même complexe ;; Deux racines conjuguées.
# me | 1 | Suites | Suites, sommes et limites | maths/suites-reelles.html | 0
Somme $1+2+\dots+n$ ;; $\dfrac{n(n+1)}2$ ;; $\dfrac{n(n-1)}2$ ;; $n^2$ ;; $\dfrac{n^2}2$ ;; Pour $n=2$, on doit trouver 3.
Somme $1+q+\dots+q^n$ ($q\neq1$) ;; $\dfrac{1-q^{n+1}}{1-q}$ ;; $\dfrac{1-q^n}{1-q}$ ;; $\dfrac{1-q}{1-q^{n+1}}$ ;; $q^{n+1}$ ;; L'exposant est le nombre de termes : $n+1$.
Somme $1^2+2^2+\dots+n^2$ ;; $\dfrac{n(n+1)(2n+1)}6$ ;; $\dfrac{n(n+1)}2$ ;; $\left(\dfrac{n(n+1)}2\right)^2$ ;; $\dfrac{n^3}3$ ;; Pour $n=2$, on doit trouver 5.
Terme d'une suite géométrique ;; $u_0\,q^n$ ;; $u_0+nq$ ;; $u_0\,n^q$ ;; $nq\,u_0$ ;; Avec $u_0+nr$, c'est une suite arithmétique.
Binôme de Newton $(a+b)^n$ ;; $\displaystyle\sum_{k=0}^n\binom nka^kb^{n-k}$ ;; $\displaystyle\sum_{k=0}^na^kb^{n-k}$ ;; $a^n+b^n$ ;; $\displaystyle\sum_{k=1}^n\binom nka^kb^k$ ;; La somme des exposants vaut toujours $n$.
$\dbinom nk$ ;; $\dfrac{n!}{k!\,(n-k)!}$ ;; $\dfrac{n!}{k!}$ ;; $\dfrac{n!}{(n-k)!}$ ;; $\dfrac{k!}{n!}$ ;; L'ordre ne compte pas.
$\displaystyle\lim_{x\to0}\dfrac{\sin x}x$ ;; $1$ ;; $0$ ;; $+\infty$ ;; Pas de limite ;; $\sin x\sim x$.
$\displaystyle\lim_{n\to\infty}\left(1+\dfrac1n\right)^n$ ;; $e$ ;; $1$ ;; $+\infty$ ;; $0$ ;; On passe au logarithme.
$\displaystyle\lim_{x\to0^+}x\ln x$ ;; $0$ ;; $-\infty$ ;; $1$ ;; $+\infty$ ;; La puissance l'emporte sur le logarithme.
Deux suites adjacentes ;; Une croît, l'autre décroît, leur différence tend vers 0 ;; Elles ont les mêmes termes ;; Elles croissent toutes les deux ;; Leur rapport tend vers 0 ;; Elles convergent vers la même limite.
# mf | 1 | Matrices | Matrices et équations différentielles | maths/calcul-matriciel.html | 0
Coefficient $(i,j)$ du produit $AB$ ;; $\displaystyle\sum_ka_{ik}b_{kj}$ ;; $a_{ij}b_{ij}$ ;; $\displaystyle\sum_ka_{ki}b_{jk}$ ;; $a_{ij}+b_{ij}$ ;; Ligne de $A$ fois colonne de $B$.
Le produit $AB$ existe si ;; Colonnes de $A$ = lignes de $B$ ;; Lignes de $A$ = colonnes de $B$ ;; $A$ et $B$ sont carrées seulement ;; $AB=BA$ ;; $(n,p)\times(p,q)$ donne $(n,q)$.
$(AB)^{-1}$ ;; $B^{-1}A^{-1}$ ;; $A^{-1}B^{-1}$ ;; $(BA)^{-1}$ ;; $AB$ ;; On inverse l'ordre.
Transposée : $\,{}^t(AB)$ ;; $\,{}^tB\,{}^tA$ ;; $\,{}^tA\,{}^tB$ ;; $\,{}^t(BA)$ ;; $BA$ ;; On inverse l'ordre aussi.
$\det(AB)$ ;; $\det A\times\det B$ ;; $\det A+\det B$ ;; $\det A-\det B$ ;; $\det(A+B)$ ;; Et $\det(A^{-1})=1/\det A$.
$\det(\lambda A)$, $A$ de taille $n$ ;; $\lambda^n\det A$ ;; $\lambda\det A$ ;; $n\lambda\det A$ ;; $\lambda^2\det A$ ;; Un $\lambda$ par colonne.
Échanger deux colonnes d'un déterminant ;; Change le signe ;; Ne change rien ;; L'annule ;; Le double ;; Deux colonnes égales : déterminant nul.
Solutions de $y'+a(x)y=0$ ;; $Ce^{-A(x)}$, $A$ primitive de $a$ ;; $Ce^{A(x)}$, $A$ primitive de $a$ ;; $Ce^{-a(x)}$ ;; $C-A(x)$ ;; Ne pas oublier le moins.
Solution générale d'une équation différentielle linéaire ;; Homogène + particulière ;; Homogène × particulière ;; Homogène seule ;; Particulière seule ;; On met les constantes à la toute fin.
Produit scalaire $\vec u\cdot\vec v$ ;; $\|\vec u\|\,\|\vec v\|\cos\theta$ ;; $\|\vec u\|\,\|\vec v\|\sin\theta$ ;; $\|\vec u\|+\|\vec v\|$ ;; $\|\vec u\wedge\vec v\|$ ;; Nul si les vecteurs sont perpendiculaires.
Norme du produit vectoriel $\vec u\wedge\vec v$ ;; $\|\vec u\|\,\|\vec v\|\,|\sin\theta|$ ;; $\|\vec u\|\,\|\vec v\|\,|\cos\theta|$ ;; $\|\vec u\|\,\|\vec v\|$ ;; $\vec u\cdot\vec v$ ;; Nul si les vecteurs sont colinéaires.
Vecteur normal au plan $ax+by+cz+d=0$ ;; $(a,b,c)$ ;; $(x,y,z)$ ;; $(a,b,d)$ ;; $(-b,a,0)$ ;; On lit les coefficients.
Distance d'un point $(x_0,y_0,z_0)$ au plan ;; $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$ ;; $|ax_0+by_0+cz_0+d|$ ;; $\dfrac{|ax_0+by_0+cz_0|}{\sqrt{a^2+b^2+c^2}}$ ;; $\dfrac{|ax_0+by_0+cz_0+d|}{a^2+b^2+c^2}$ ;; On divise par la norme du vecteur normal.
`;
