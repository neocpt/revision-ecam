/* QCM « par cœur » : physique. Une ligne = question ;; bonne réponse ;; 3 mauvaises ;; astuce. Formules entre $…$.
   Titre de chapitre : # id | année | n° | titre | page | 1 si au programme du partiel de janvier 2027 */
(window.QCM = window.QCM || {}).phys = String.raw`
# e1 | 2 | Ch1 | Filtres passifs | aem2-electronique/ch1-filtres-passifs.html | 0
Impédance d'un condensateur ;; $\dfrac{1}{jC\omega}$ ;; $jC\omega$ ;; $jL\omega$ ;; $\dfrac{j}{C\omega}$ ;; À haute fréquence, elle tend vers 0 : le condensateur devient un fil.
Impédance d'une bobine ;; $jL\omega$ ;; $\dfrac{1}{jL\omega}$ ;; $L\omega$ ;; $-jL\omega$ ;; À haute fréquence, elle devient très grande : la bobine coupe le courant.
Condensateur à très basse fréquence ;; Interrupteur ouvert ;; Fil ;; Résistance $R$ ;; Source de tension ;; Le condensateur bloque le continu.
Bobine à très basse fréquence ;; Fil ;; Interrupteur ouvert ;; Résistance $R$ ;; Source de courant ;; La bobine, c'est l'inverse du condensateur.
Gain en décibels ;; $20\log|\underline H|$ ;; $10\log|\underline H|$ ;; $20\ln|\underline H|$ ;; $\log(20|\underline H|)$ ;; 20 pour un rapport de tensions, avec le log en base 10.
Passe-bas du 1er ordre ;; $\dfrac{H_0}{1+jx}$ ;; $\dfrac{H_0\,jx}{1+jx}$ ;; $\dfrac{H_0}{1-x^2}$ ;; $H_0(1+jx)$ ;; Quand $x\to0$, il reste $H_0$ : les basses fréquences passent.
Passe-haut du 1er ordre ;; $\dfrac{H_0\,jx}{1+jx}$ ;; $\dfrac{H_0}{1+jx}$ ;; $H_0\,jx$ ;; $\dfrac{H_0}{jx}$ ;; Quand $x\to0$, ça tend vers 0 : les basses fréquences sont coupées.
Passe-bas du 2e ordre ;; $\dfrac{H_0}{1+j\frac xQ-x^2}$ ;; $\dfrac{H_0\,j\frac xQ}{1+j\frac xQ-x^2}$ ;; $\dfrac{-H_0x^2}{1+j\frac xQ-x^2}$ ;; $\dfrac{H_0}{1+jQx+x^2}$ ;; Le dénominateur est toujours le même, seul le numérateur change.
Passe-bande du 2e ordre ;; $\dfrac{H_0}{1+jQ\left(x-\frac1x\right)}$ ;; $\dfrac{H_0}{1+jQ\left(x+\frac1x\right)}$ ;; $\dfrac{H_0}{1+j\frac xQ-x^2}$ ;; $\dfrac{H_0}{1+jx}$ ;; En $x=1$, la parenthèse s'annule : le gain est maximal.
Gain à la coupure, par rapport au maximum ;; $-3$ dB ;; $-20$ dB ;; $-6$ dB ;; $-1$ dB ;; Le module est divisé par $\sqrt2$.
Pente d'un filtre du 1er ordre dans la bande coupée ;; 20 dB par décade ;; 40 dB par décade ;; 3 dB par décade ;; 10 dB par décade ;; 20 par ordre : ordre 2 donne 40.
En régime sinusoïdal, dériver revient à ;; Multiplier par $j\omega$ ;; Diviser par $j\omega$ ;; Multiplier par $\omega$ ;; Multiplier par $-\omega^2$ ;; Intégrer, c'est diviser par $j\omega$.
Pulsation de coupure d'un circuit RC ;; $\dfrac1{RC}$ ;; $RC$ ;; $\dfrac RC$ ;; $\dfrac1{\sqrt{RC}}$ ;; $RC$ est un temps, donc $1/RC$ est une pulsation.
Largeur de la bande passante d'un passe-bande ;; $\Delta\omega=\dfrac{\omega_0}Q$ ;; $\Delta\omega=Q\,\omega_0$ ;; $\Delta\omega=\dfrac{\omega_0}{2Q}$ ;; $\Delta\omega=\dfrac Q{\omega_0}$ ;; Grand $Q$ : filtre très sélectif, donc bande étroite.
Que veut dire SLCI ? ;; Système linéaire, continu, invariant ;; Système logique à commande interne ;; Signal linéaire à courant imposé ;; Système limité, causal, instable ;; Linéaire : on peut additionner les réponses (superposition).
# e2 | 2 | Ch2 | Fourier et stabilité | aem2-electronique/ch2-filtrage-fourier.html | 0
La composante continue $U_0$, c'est ;; La valeur moyenne du signal ;; La valeur maximale ;; La valeur efficace ;; L'amplitude du fondamental ;; Un signal symétrique autour de 0 a $U_0=0$.
Le fondamental a pour fréquence ;; $f$, celle du signal ;; $2f$ ;; $0$ ;; $f/2$ ;; L'harmonique de rang $n$ est à $nf$.
Amplitude des harmoniques d'un créneau ;; $\dfrac{C_1}n$, rangs impairs ;; $\dfrac{C_1}{n^2}$, rangs impairs ;; $\dfrac{C_1}n$, tous les rangs ;; $C_1$ seul ;; Le créneau a des fronts raides : le spectre s'éteint lentement.
Amplitude des harmoniques d'un triangle ;; $\dfrac{C_1}{n^2}$, rangs impairs ;; $\dfrac{C_1}n$, rangs impairs ;; $\dfrac{C_1}{n^3}$, rangs pairs ;; $C_1$ seul ;; Le triangle est plus doux que le créneau : il décroît plus vite.
Les harmoniques de rang élevé décrivent ;; Les variations brutales (fronts, angles) ;; L'allure générale ;; La valeur moyenne ;; La période ;; Si un passe-bas les coupe, les fronts s'arrondissent.
Un filtre linéaire peut-il créer de nouvelles fréquences ? ;; Non, jamais ;; Oui, toujours ;; Oui, s'il est passe-haut ;; Oui, si $Q>1$ ;; De nouvelles fréquences prouvent un système non linéaire.
Ordre 1 ou 2 : stable si les coefficients $D_i$ sont ;; Tous de même signe ;; Tous égaux à 1 ;; De signes alternés ;; Tous nuls sauf un ;; Un filtre passif est toujours stable.
Amplitude de sortie pour l'harmonique $n$ ;; $S_n=|\underline H(\omega_n)|\,E_n$ ;; $S_n=\arg\underline H(\omega_n)\,E_n$ ;; $S_n=\dfrac{E_n}{n}$ ;; $S_n=|\underline H(\omega_1)|\,E_n$ ;; On prend le gain à la fréquence de cet harmonique.
# e3 | 2 | Ch3 | ALI en régime linéaire | aem2-electronique/ch3-ali-regime-lineaire.html | 1
ALI idéal : courants d'entrée ;; $i_+=i_-=0$ ;; $i_+=-i_-$ ;; $i_+=i_-=\infty$ ;; $i_+=i_s$ ;; Toujours vrai, en linéaire comme en saturé.
ALI en régime linéaire ;; $v_+=v_-$ ;; $v_s=\pm V_{sat}$ ;; $v_+=-v_-$ ;; $v_s=0$ ;; $\varepsilon=v_+-v_-=0$.
Le régime linéaire est possible si la rétroaction est ;; Sur l'entrée $-$ ;; Sur l'entrée $+$ seule ;; Absente ;; Sur l'alimentation ;; Sur $+$ seule, ou aucune : saturé.
Montage suiveur ;; $V_s=V_e$ ;; $V_s=-V_e$ ;; $V_s=2V_e$ ;; $V_s=0$ ;; Il sert à isoler deux étages : entrée infinie, sortie nulle.
Montage inverseur ;; $V_s=-\dfrac{R_2}{R_1}V_e$ ;; $V_s=-\dfrac{R_1}{R_2}V_e$ ;; $V_s=\left(1+\dfrac{R_2}{R_1}\right)V_e$ ;; $V_s=\dfrac{R_2}{R_1}V_e$ ;; $R_2$ est entre la sortie et l'entrée $-$.
Montage non inverseur ;; $V_s=\left(1+\dfrac{R_2}{R_1}\right)V_e$ ;; $V_s=\dfrac{R_2}{R_1}V_e$ ;; $V_s=\left(1+\dfrac{R_1}{R_2}\right)V_e$ ;; $V_s=-\dfrac{R_2}{R_1}V_e$ ;; Le gain est toujours au moins 1.
Impédance d'entrée de l'inverseur ;; $R_1$ ;; $\infty$ ;; $R_2$ ;; $0$ ;; Le suiveur et le non inverseur ont une entrée infinie.
Montage intégrateur ;; $V_s=-\dfrac1{RC}\displaystyle\int V_e\,dt$ ;; $V_s=-RC\dfrac{dV_e}{dt}$ ;; $V_s=-RC\displaystyle\int V_e\,dt$ ;; $V_s=\dfrac{R}{C}\displaystyle\int V_e\,dt$ ;; Le condensateur est entre la sortie et l'entrée $-$.
Montage dérivateur ;; $V_s=-RC\dfrac{dV_e}{dt}$ ;; $V_s=-\dfrac1{RC}\dfrac{dV_e}{dt}$ ;; $V_s=-\dfrac1{RC}\displaystyle\int V_e\,dt$ ;; $V_s=\dfrac{dV_e}{dt}$ ;; On échange R et C par rapport à l'intégrateur.
Fonction de transfert de l'intégrateur ;; $-\dfrac1{jRC\omega}$ ;; $-jRC\omega$ ;; $\dfrac{1}{1+jRC\omega}$ ;; $-\dfrac{R}{C\omega}$ ;; Intégrer = diviser par $j\omega$.
Pseudo-intégrateur ($R'$ en parallèle sur $C$) ;; $-\dfrac{R'/R}{1+jR'C\omega}$ ;; $-\dfrac{R/R'}{1+jRC\omega}$ ;; $-\dfrac{1}{jRC\omega}$ ;; $1+\dfrac{R'}{R}$ ;; $R'$ évite que la sortie dérive vers la saturation.
Produit gain-bande d'un ALI réel ;; $G\times f_{-3\,dB}=$ constante ;; $G+f_{-3\,dB}=$ constante ;; $\dfrac{G}{f_{-3\,dB}}=$ constante ;; $G=f_{-3\,dB}$ ;; Plus on amplifie, plus la bande passante est étroite.
Unité du slew rate ;; V/µs ;; V·s ;; Hz ;; dB ;; C'est la vitesse maximale de variation de la sortie.
Gain d'un non inverseur si $R_1=R_2$ ;; $2$ ;; $1$ ;; $-1$ ;; $0$ ;; $1+\frac{R_2}{R_1}$.
Impédance d'entrée du non inverseur (ALI idéal) ;; Infinie ;; $R_1$ ;; $0$ ;; $R_2$ ;; Aucun courant n'entre dans l'ALI.
Rôle d'un suiveur ;; Isoler deux étages sans changer la tension ;; Amplifier la tension ;; Inverser le signal ;; Filtrer les aigus ;; Il ne prend aucun courant à l'étage d'avant.
Intérêt de $R'$ dans le pseudo-intégrateur ;; Éviter la saturation due à la composante continue ;; Augmenter la fréquence ;; Inverser le signal ;; Supprimer le condensateur ;; En continu, le gain vaut $-\frac{R'}R$ au lieu de l'infini.
# e4 | 2 | Ch4 | ALI en régime saturé | aem2-electronique/ch4-ali-regime-sature.html | 1
ALI saturé avec $v_+>v_-$ ;; $v_s=+V_{sat}$ ;; $v_s=-V_{sat}$ ;; $v_s=0$ ;; $v_s=v_+$ ;; La sortie prend le signe de $\varepsilon=v_+-v_-$.
ALI saturé avec $v_+<v_-$ ;; $v_s=-V_{sat}$ ;; $v_s=+V_{sat}$ ;; $v_s=0$ ;; $v_s=v_-$ ;; Si l'entrée $-$ gagne, la sortie est négative.
ALI sans aucune rétroaction ;; Saturé (comparateur simple) ;; Linéaire ;; Suiveur ;; Intégrateur ;; Il compare les deux entrées.
Rétroaction sur l'entrée $+$ seule ;; Saturé : comparateur à hystérésis ;; Linéaire : amplificateur ;; Linéaire : suiveur ;; Impossible ;; On l'appelle aussi trigger de Schmitt.
Seuils du trigger non inverseur ;; $\pm\dfrac{R_1}{R_2}V_{sat}$ ;; $\pm\dfrac{R_1}{R_1+R_2}V_{sat}$ ;; $\pm\dfrac{R_2}{R_1}V_{sat}$ ;; $\pm V_{sat}$ ;; Entrée sur $+$ à travers $R_1$ ; on écrit $\varepsilon=0$.
Seuils du trigger inverseur symétrique ;; $\pm\dfrac{R_1}{R_1+R_2}V_{sat}$ ;; $\pm\dfrac{R_1}{R_2}V_{sat}$ ;; $\pm\dfrac{R_2}{R_1}V_{sat}$ ;; $\pm2V_{sat}$ ;; Simple pont diviseur entre la sortie et la masse.
À quoi sert l'hystérésis ? ;; Éviter les basculements parasites dus au bruit ;; Augmenter le gain ;; Filtrer les basses fréquences ;; Diminuer $V_{sat}$ ;; Deux seuils différents : il faut vraiment changer pour rebasculer.
Gain dynamique de l'ALI réel ;; $\dfrac{\mu_0}{1+j\omega/\omega_0}$ ;; $\mu_0\,j\omega$ ;; $\dfrac{\mu_0\,j\omega/\omega_0}{1+j\omega/\omega_0}$ ;; $\mu_0(1+j\omega/\omega_0)$ ;; C'est un passe-bas du 1er ordre.
Stabilité : au dénominateur, coefficients de signes opposés ;; Instable, donc saturé ;; Stable, donc linéaire ;; Oscillateur sinusoïdal ;; On ne peut pas conclure ;; Même signe : stable.
Cycle d'hystérésis du comparateur inverseur : sortie pour $e$ très grand ;; $-V_{sat}$ ;; $+V_{sat}$ ;; $0$ ;; $e$ ;; $e$ est sur l'entrée $-$, donc $v_-$ gagne.
# e5 | 2 | Ch5 | Oscillateurs | aem2-electronique/ch5-oscillateurs.html | 0
Un astable possède ;; Aucun état stable ;; Un état stable ;; Deux états stables ;; Une infinité d'états stables ;; Il bascule tout seul : c'est un oscillateur.
Un bistable possède ;; Deux états stables ;; Un état stable ;; Aucun état stable ;; Trois états stables ;; Exemple : le trigger.
Critère de Barkhausen ;; $\underline A\,\underline H=1$ ;; $\underline A+\underline H=1$ ;; $\underline A\,\underline H=0$ ;; $\underline A=\underline H$ ;; Module 1 et phase 0 sur un tour de boucle.
Un oscillateur à relaxation, c'est ;; Comparateur à hystérésis + intégrateur ;; Passe-bande + suiveur ;; Deux intégrateurs ;; Deux comparateurs simples ;; Il donne un créneau et un triangle.
Fréquence d'un oscillateur LC ;; $\dfrac1{2\pi\sqrt{LC}}$ ;; $\dfrac{1}{2\pi LC}$ ;; $2\pi\sqrt{LC}$ ;; $\dfrac{\sqrt{LC}}{2\pi}$ ;; $\omega_0=1/\sqrt{LC}$, puis on divise par $2\pi$.
Oscillateur de Wien : amplification minimale pour démarrer ;; $3$ ;; $1$ ;; $\dfrac13$ ;; $10$ ;; Le filtre a un gain maximal de 1/3, l'amplificateur compense.
Oscillateur de Wien : pulsation ;; $\dfrac1{RC}$ ;; $\dfrac{1}{\sqrt{LC}}$ ;; $RC$ ;; $\dfrac{3}{RC}$ ;; La période vaut $2\pi RC$.
Pour $\ddot s+D_1\dot s+\omega_0^2s=0$, sinusoïde pure si ;; $D_1=0$ ;; $D_1>0$ ;; $D_1<0$ ;; $D_1=\omega_0$ ;; $D_1>0$ : amorti. $D_1<0$ : l'amplitude grandit.
Période du multivibrateur du TP ;; $\dfrac{4R_1RC}{R_2}$ ;; $2\pi RC$ ;; $\dfrac{4R_2RC}{R_1}$ ;; $RC\ln2$ ;; Elle ne dépend pas de $V_{sat}$.
Oscillateur quasi-sinusoïdal : les deux blocs ;; Un amplificateur et un filtre sélectif ;; Un comparateur et un intégrateur ;; Deux filtres ;; Deux comparateurs ;; Avec un comparateur, on obtient un multivibrateur (signal carré).
# e6 | 2 | Ch6 | Électronique numérique | aem2-electronique/ch6-electronique-numerique.html | 0
Critère de Nyquist-Shannon ;; $f_e>2f_{max}$ ;; $f_e>f_{max}$ ;; $f_e<2f_{max}$ ;; $f_e=\dfrac{f_{max}}2$ ;; Au moins 2 points par période.
Nombre de codes avec $p$ bits ;; $2^p$ ;; $2p$ ;; $p^2$ ;; $10^p$ ;; 8 bits : 256 codes.
Pas de quantification ;; $q=\dfrac{\Delta s}{2^p-1}$ ;; $q=\dfrac{2^p}{\Delta s}$ ;; $q=\Delta s\times2^p$ ;; $q=\dfrac{\Delta s}{p}$ ;; $2^p$ codes séparent $2^p-1$ intervalles.
Résolution du spectre ;; $\Delta f=\dfrac{f_e}N$ ;; $\Delta f=\dfrac N{f_e}$ ;; $\Delta f=\dfrac{f_e}2$ ;; $\Delta f=Nf_e$ ;; C'est aussi 1 divisé par la durée d'acquisition.
Filtre anti-repliement ;; Passe-bas analogique, avant l'échantillonneur ;; Passe-bas numérique, après le CAN ;; Passe-haut, avant l'échantillonneur ;; Passe-bande, après le CNA ;; Après l'échantillonnage, c'est trop tard.
Durée d'acquisition de $N$ points ;; $\tau=\dfrac N{f_e}$ ;; $\tau=N f_e$ ;; $\tau=\dfrac{f_e}N$ ;; $\tau=\dfrac1{f_e}$ ;; $N$ points séparés de $T_e=1/f_e$.
Rôle du CAN ;; Convertir l'analogique en numérique ;; Convertir le numérique en analogique ;; Amplifier le signal ;; Filtrer le bruit ;; Le CNA fait l'inverse.
Fréquence vue s'il y a repliement ;; $|f-kf_e|$ ;; $f+f_e$ ;; $2f_e$ ;; $f/f_e$ ;; On prend $k$ pour retomber entre 0 et $f_e/2$.
# p7 | 2 | Ch7 | Moment cinétique | aem2-physique/ch7-moment-cinetique.html | 1
Moment cinétique d'un point $M$ par rapport à $O$ ;; $\overrightarrow{OM}\wedge m\vec v$ ;; $m\vec v\wedge\overrightarrow{OM}$ ;; $\overrightarrow{OM}\cdot m\vec v$ ;; $\overrightarrow{OM}\wedge\vec F$ ;; Le bras d'abord, la quantité de mouvement ensuite.
Unité du moment cinétique ;; kg·m²·s⁻¹ ;; kg·m·s⁻¹ ;; kg·m²·s⁻² ;; N·m ;; Une inertie (kg·m²) fois une vitesse angulaire (s⁻¹).
Moment d'une force $\vec F$ par rapport à $O$ ;; $\overrightarrow{OM}\wedge\vec F$ ;; $\vec F\wedge\overrightarrow{OM}$ ;; $\overrightarrow{OM}\cdot\vec F$ ;; $m\,\overrightarrow{OM}\wedge\vec v$ ;; Même ordre que pour le moment cinétique.
Valeur du moment avec le bras de levier $d$ ;; $F\,d$ ;; $\dfrac Fd$ ;; $F\,d^2$ ;; $\dfrac12F\,d$ ;; $d$ = distance de l'axe à la droite d'action.
Unité d'un moment de force ;; N·m ;; N/m ;; J/s ;; kg·m² ;; Une force fois une longueur.
Le moment d'une force sur un axe est nul si ;; Elle coupe l'axe ou lui est parallèle ;; Elle est perpendiculaire à l'axe ;; Elle est constante ;; Elle est loin de l'axe ;; Pousser une porte sur ses gonds ne la fait pas tourner.
Théorème du moment cinétique (point fixe $O$) ;; $\dfrac{d\vec L_O}{dt}=\sum\vec{\mathcal M}_O(\vec F)$ ;; $\vec L_O=\sum\vec{\mathcal M}_O(\vec F)$ ;; $\dfrac{d\vec L_O}{dt}=\sum\vec F$ ;; $m\vec a=\sum\vec{\mathcal M}_O(\vec F)$ ;; C'est le PFD de la rotation.
Moment cinétique sur un axe de rotation ;; $L_\Delta=J_\Delta\,\omega$ ;; $L_\Delta=\tfrac12J_\Delta\,\omega^2$ ;; $L_\Delta=J_\Delta\,\dot\omega$ ;; $L_\Delta=m\,\omega$ ;; Comme $p=mv$, avec $J$ à la place de $m$.
Moment d'inertie d'un point à la distance $r$ ;; $mr^2$ ;; $mr$ ;; $\tfrac12mr^2$ ;; $\dfrac m{r^2}$ ;; La distance est au carré.
Moment d'un couple de forces ($d$ : distance entre les deux droites) ;; $F\,d$, le même en tout point ;; $2F\,d$ ;; $F\,d$, seulement au milieu ;; $0$ ;; $d$ = distance entre les deux droites d'action.
Équation du pendule simple ;; $\ddot\theta+\dfrac gL\sin\theta=0$ ;; $\ddot\theta+\dfrac Lg\sin\theta=0$ ;; $\ddot\theta-\dfrac gL\sin\theta=0$ ;; $\dot\theta+\dfrac gL\sin\theta=0$ ;; Petits angles : $\sin\theta\simeq\theta$.
Période du pendule simple (petits angles) ;; $2\pi\sqrt{\dfrac Lg}$ ;; $2\pi\sqrt{\dfrac gL}$ ;; $\sqrt{\dfrac Lg}$ ;; $2\pi\dfrac Lg$ ;; Plus le fil est long, plus c'est lent. La masse ne compte pas.
À l'équilibre en rotation ;; $\sum\mathcal M_\Delta=0$ ;; $\sum\mathcal M_\Delta=J_\Delta$ ;; $\mathcal M_\Delta(\vec P)=0$ ;; $J_\Delta=0$ ;; On choisit l'axe qui élimine le plus d'inconnues.
Moment d'une force qui passe par le point $O$ ;; $\vec0$ ;; $F\,d$ ;; $\vec F$ ;; Maximal ;; Le bras de levier est nul. On choisit souvent $O$ pour ça.
Moment de la réaction d'un pivot idéal sur son axe ;; $0$ ;; $R\,d$ ;; $mg$ ;; $J\ddot\theta$ ;; C'est pour ça qu'on écrit le théorème sur cet axe.
# p8 | 2 | Ch8 | Forces centrales | aem2-physique/ch8-forces-centrales.html | 1
Pour une force centrale, ce qui se conserve ;; Le moment cinétique $\vec L_O$ ;; La quantité de mouvement ;; La vitesse ;; La distance $r$ ;; Le moment de la force est nul : elle passe par $O$.
Force centrale : le mouvement est ;; Plan ;; Toujours circulaire ;; Toujours rectiligne ;; Hélicoïdal ;; Conséquence de $\vec L_O$ constant.
Constante des aires ;; $C=r^2\dot\theta$ ;; $C=r\dot\theta$ ;; $C=r\dot\theta^2$ ;; $C=\tfrac12r^2\dot\theta$ ;; $C=L_O/m$.
Aire balayée pendant $\Delta t$ ;; $\tfrac12C\,\Delta t$ ;; $C\,\Delta t$ ;; $2C\,\Delta t$ ;; $\tfrac12C^2\Delta t$ ;; Des durées égales donnent des aires égales.
Vitesse au carré en polaire ;; $\dot r^2+r^2\dot\theta^2$ ;; $\dot r^2+\dot\theta^2$ ;; $(\dot r+r\dot\theta)^2$ ;; $\dot r^2+r\dot\theta^2$ ;; Les deux composantes $\dot r$ et $r\dot\theta$ sont perpendiculaires.
Énergie potentielle effective ;; $\dfrac{mC^2}{2r^2}+E_P(r)$ ;; $\dfrac{mC^2}{2r}+E_P(r)$ ;; $\dfrac12m\dot r^2+E_P(r)$ ;; $E_P(r)-\dfrac{mC^2}{2r^2}$ ;; C'est la part $\tfrac12mr^2\dot\theta^2$ où on remplace $\dot\theta=C/r^2$.
On trouve $r_{min}$ et $r_{max}$ avec ;; $E_{Peff}(r)=E_M$ ;; $E_{Peff}(r)=0$ ;; $E_P(r)=E_M$ ;; $\dot\theta=0$ ;; Aux bornes, $\dot r=0$.
Lien entre force et énergie potentielle ;; $F=-\dfrac{dE_P}{dr}$ ;; $F=\dfrac{dE_P}{dr}$ ;; $F=-E_P\,r$ ;; $F=\displaystyle\int E_P\,dr$ ;; Le signe moins : la force pousse vers les énergies basses.
Énergie potentielle de gravitation ;; $-\dfrac{Gm_Om_M}r$ ;; $-\dfrac{Gm_Om_M}{r^2}$ ;; $+\dfrac{Gm_Om_M}r$ ;; $m_Mgr^2$ ;; Force en $1/r^2$, énergie en $1/r$.
Force $F=\dfrac K{r^2}$ attractive si ;; $K<0$ ;; $K>0$ ;; $K=0$ ;; $K=1$ ;; Gravitation : $K=-Gm_Om_M$.
État lié si ;; $E_M<0$ ;; $E_M>0$ ;; $E_M=0$ ;; $E_P>0$ ;; Lié : ellipse ou cercle, le point ne s'échappe pas.
Excentricité d'une ellipse ;; $0<e<1$ ;; $e=0$ ;; $e=1$ ;; $e>1$ ;; 0 cercle, 1 parabole, plus de 1 hyperbole.
Excentricité d'une parabole ;; $e=1$ ;; $e=0$ ;; $e=2$ ;; $e<1$ ;; C'est la limite : $E_M=0$.
Demi-grand axe $a$ ;; $\dfrac{r_{min}+r_{max}}2$ ;; $r_{min}+r_{max}$ ;; $\dfrac{r_{max}-r_{min}}2$ ;; $\sqrt{r_{min}r_{max}}$ ;; La différence divisée par 2 donne $c$.
3e loi de Kepler ;; $\dfrac{T^2}{a^3}=\dfrac{4\pi^2}{Gm_S}$ ;; $\dfrac{T^3}{a^2}=\dfrac{4\pi^2}{Gm_S}$ ;; $\dfrac{T^2}{a^3}=\dfrac{Gm_S}{4\pi^2}$ ;; $\dfrac{T}{a}=\dfrac{2\pi}{Gm_S}$ ;; Temps au carré, axe au cube.
Énergie mécanique sur une ellipse ;; $-\dfrac{Gm_Sm}{2a}$ ;; $-\dfrac{Gm_Sm}{a}$ ;; $+\dfrac{Gm_Sm}{2a}$ ;; $-\dfrac{Gm_Sm}{2a^2}$ ;; Elle ne dépend que du grand axe.
Vitesse sur une orbite circulaire de rayon $R$ ;; $\sqrt{\dfrac{Gm_S}R}$ ;; $\sqrt{\dfrac{2Gm_S}R}$ ;; $\dfrac{Gm_S}R$ ;; $\sqrt{Gm_SR}$ ;; Plus on est loin, plus on va lentement.
Vitesse de libération ;; $\sqrt{\dfrac{2Gm_T}{R_T}}$ ;; $\sqrt{\dfrac{Gm_T}{R_T}}$ ;; $\dfrac{2Gm_T}{R_T}$ ;; $\sqrt{\dfrac{Gm_T}{2R_T}}$ ;; On écrit $E_M=0$. Pour la Terre : 11,2 km/s.
1re vitesse cosmique (Terre) ;; 7,9 km/s ;; 11,2 km/s ;; 3,0 km/s ;; 42 km/s ;; Orbite au ras du sol.
Force gravitationnelle (valeur) ;; $\dfrac{Gm_1m_2}{r^2}$ ;; $\dfrac{Gm_1m_2}r$ ;; $\dfrac{G(m_1+m_2)}{r^2}$ ;; $Gm_1m_2r^2$ ;; En $1/r$, c'est l'énergie potentielle.
Valeur de $G$ ;; $6{,}67\cdot10^{-11}$ N·m²·kg⁻² ;; $6{,}67\cdot10^{-9}$ N·m²·kg⁻² ;; $9{,}81$ N·m²·kg⁻² ;; $6{,}02\cdot10^{23}$ N·m²·kg⁻² ;; Mesurée par Cavendish avec un pendule de torsion.
1re loi de Kepler ;; Orbite en ellipse, Soleil à un foyer ;; Orbite en ellipse, Soleil au centre ;; Orbite circulaire ;; Aires égales en temps égaux ;; Les aires, c'est la 2e loi.
2e loi de Kepler ;; Aires égales en des durées égales ;; Vitesse constante ;; $\frac{T^2}{a^3}$ constant ;; Orbite en ellipse ;; La planète va plus vite quand elle est près du Soleil.
Demi-grand axe de l'ellipse de Hohmann ;; $\dfrac{R_1+R_2}2$ ;; $R_1+R_2$ ;; $R_2-R_1$ ;; $\sqrt{R_1R_2}$ ;; L'ellipse touche les deux cercles. Tombé en 2025 et en 2026.
Durée d'un transfert de Hohmann ;; La moitié de la période de l'ellipse ;; La période de l'ellipse ;; Le quart de la période ;; La période du grand cercle ;; On ne fait qu'un demi-tour.
Vitesse au périgée et à l'apogée ;; $r_Pv_P=r_Av_A$ ;; $v_P=v_A$ ;; $r_Pv_A=r_Av_P$ ;; $r_P^2v_P=r_A^2v_A$ ;; Conservation du moment cinétique.
Un satellite géostationnaire tourne en ;; Un jour sidéral (environ 23 h 56 min) ;; 12 h ;; Un an ;; 90 min ;; Dans le plan de l'équateur, à environ 36 000 km d'altitude.
Énergie mécanique sur une orbite circulaire de rayon $R$ ;; $-\dfrac{Gm_Tm}{2R}$ ;; $-\dfrac{Gm_Tm}R$ ;; $+\dfrac{Gm_Tm}{2R}$ ;; $0$ ;; $E_c=-E_M$ et $E_P=2E_M$.
Énergie mécanique d'une trajectoire parabolique ;; $0$ ;; Négative ;; Positive ;; Infinie ;; Juste assez pour partir. Hyperbole : positive.
# p9 | 2 | Ch9 | Solide en rotation | aem2-physique/ch9-solide-rotation.html | 1
TMC pour un solide autour d'un axe fixe ;; $J_\Delta\ddot\theta=\sum\mathcal M_\Delta$ ;; $J_\Delta\dot\theta=\sum\mathcal M_\Delta$ ;; $m\ddot\theta=\sum\mathcal M_\Delta$ ;; $\tfrac12J_\Delta\dot\theta^2=\sum\mathcal M_\Delta$ ;; Comme $ma=\sum F$.
Énergie cinétique de rotation ;; $\tfrac12J_\Delta\dot\theta^2$ ;; $J_\Delta\dot\theta^2$ ;; $\tfrac12J_\Delta\dot\theta$ ;; $\tfrac12m\dot\theta^2$ ;; Comme $\tfrac12mv^2$.
Puissance d'un moment ;; $\mathcal M_\Delta\,\dot\theta$ ;; $\mathcal M_\Delta\,\theta$ ;; $\mathcal M_\Delta\,\ddot\theta$ ;; $\tfrac12\mathcal M_\Delta\,\dot\theta^2$ ;; Comme $P=Fv$.
Vitesse d'un point à la distance $r$ de l'axe ;; $r\,|\dot\theta|$ ;; $\dfrac{|\dot\theta|}r$ ;; $r\,\dot\theta^2$ ;; $r^2|\dot\theta|$ ;; Même vitesse angulaire pour tous, mais le bord va plus vite.
Théorème de Huygens ;; $J_{\Delta'}=J_{\Delta G}+md^2$ ;; $J_{\Delta'}=J_{\Delta G}-md^2$ ;; $J_{\Delta'}=J_{\Delta G}+md$ ;; $J_{\Delta'}=md^2J_{\Delta G}$ ;; On ajoute toujours en partant du centre de masse.
Inertie : cerceau, son axe ;; $mR^2$ ;; $\tfrac12mR^2$ ;; $\tfrac23mR^2$ ;; $\tfrac25mR^2$ ;; Toute la masse est au bord : le maximum.
Inertie : disque ou cylindre plein, son axe ;; $\tfrac12mR^2$ ;; $mR^2$ ;; $\tfrac25mR^2$ ;; $\tfrac14mR^2$ ;; La moitié du cerceau.
Inertie : boule pleine ;; $\tfrac25mR^2$ ;; $\tfrac23mR^2$ ;; $\tfrac12mR^2$ ;; $\tfrac13mR^2$ ;; La sphère creuse a 2/3.
Inertie : sphère creuse ;; $\tfrac23mR^2$ ;; $\tfrac25mR^2$ ;; $mR^2$ ;; $\tfrac12mR^2$ ;; Le creux est toujours plus grand que le plein.
Inertie : tige, axe au centre ;; $\tfrac1{12}mL^2$ ;; $\tfrac13mL^2$ ;; $\tfrac12mL^2$ ;; $\tfrac16mL^2$ ;; Quatre fois moins qu'au bout.
Inertie : tige, axe au bout ;; $\tfrac13mL^2$ ;; $\tfrac1{12}mL^2$ ;; $\tfrac12mL^2$ ;; $mL^2$ ;; Au bout : 1/3.
Définition de l'inertie d'un solide continu ;; $\displaystyle\int r_\Delta^2\,dm$ ;; $\displaystyle\int r_\Delta\,dm$ ;; $\displaystyle\int m\,dr_\Delta$ ;; $\displaystyle\int r_\Delta^2\,dt$ ;; $r_\Delta$ = distance à l'axe.
Période du pendule pesant ($a=OG$) ;; $2\pi\sqrt{\dfrac{J_\Delta}{mga}}$ ;; $2\pi\sqrt{\dfrac{mga}{J_\Delta}}$ ;; $2\pi\sqrt{\dfrac ag}$ ;; $2\pi\dfrac{J_\Delta}{mga}$ ;; Avec $J=ma^2$, on retrouve le pendule simple.
Période du pendule de torsion ;; $2\pi\sqrt{\dfrac{J_\Delta}C}$ ;; $2\pi\sqrt{\dfrac C{J_\Delta}}$ ;; $2\pi\sqrt{\dfrac{J_\Delta}{mg}}$ ;; $2\pi\,J_\Delta C$ ;; Comme le ressort : $2\pi\sqrt{m/k}$.
Couple de rappel d'un fil de torsion ;; $-C\theta$ ;; $-C\dot\theta$ ;; $+C\theta$ ;; $-C\theta^2$ ;; Comme un ressort : $-kx$.
Énergie cinétique d'une roue qui roule ;; $\tfrac12mv^2+\tfrac12J\omega^2$ ;; $\tfrac12mv^2$ ;; $\tfrac12J\omega^2$ ;; $mv^2+J\omega^2$ ;; Translation du centre + rotation propre.
Énergie potentielle d'un fil de torsion ;; $\tfrac12C\theta^2$ ;; $C\theta$ ;; $-\tfrac12C\theta^2$ ;; $C\theta^2$ ;; Comme $\tfrac12kx^2$ pour un ressort.
Pulsation propre du pendule de torsion ;; $\sqrt{\dfrac C{J_\Delta}}$ ;; $\sqrt{\dfrac{J_\Delta}C}$ ;; $\dfrac C{J_\Delta}$ ;; $2\pi\sqrt{\dfrac{J_\Delta}C}$ ;; Comme $\sqrt{k/m}$.
Travail des forces intérieures d'un solide indéformable ;; $0$ ;; $\tfrac12J\omega^2$ ;; $mgh$ ;; Toujours négatif ;; Les distances entre les points ne changent pas.
Théorème de l'énergie cinétique pour un solide ;; $\dfrac{dE_c}{dt}=P_{ext}$ ;; $\dfrac{dE_c}{dt}=0$ ;; $E_c=P_{ext}$ ;; $\dfrac{dE_c}{dt}=J\omega$ ;; Le solide ne se déforme pas : pas de puissance intérieure.
# p10 | 2 | Ch10 | Champ magnétique, Laplace | aem2-physique/td10-11-magnetisme-induction.html | 1
Champ d'un fil infini à la distance $r$ ;; $\dfrac{\mu_0i}{2\pi r}$ ;; $\dfrac{\mu_0i}{2r}$ ;; $\dfrac{\mu_0i}{4\pi r^2}$ ;; $\mu_0ni$ ;; $2\pi r$ = périmètre de la ligne de champ circulaire.
Champ au centre d'une spire de rayon $R$ ;; $\dfrac{\mu_0i}{2R}$ ;; $\dfrac{\mu_0i}{2\pi R}$ ;; $\mu_0iR$ ;; $\dfrac{\mu_0i}{4\pi R}$ ;; Pas de $\pi$ pour la spire.
Champ dans un solénoïde long ;; $\mu_0ni$ avec $n=\dfrac N\ell$ ;; $\mu_0Ni$ ;; $\dfrac{\mu_0i}{2\pi n}$ ;; $\dfrac{\mu_0n}{i}$ ;; $n$ = nombre de spires par mètre. Champ uniforme dedans, nul dehors.
Force de Lorentz magnétique ;; $q\,\vec v\wedge\vec B$ ;; $q\,\vec B\wedge\vec v$ ;; $q\,\vec v\cdot\vec B$ ;; $q\,\vec B$ ;; Perpendiculaire à la vitesse : elle ne travaille pas.
Force de Laplace sur une tige ;; $i\,\vec L\wedge\vec B$ ;; $i\,\vec B\wedge\vec L$ ;; $q\,\vec L\wedge\vec B$ ;; $\dfrac{i\vec L}{B}$ ;; $\vec L$ est dans le sens du courant.
Deux fils parallèles, courants de même sens ;; Ils s'attirent ;; Ils se repoussent ;; Aucune force ;; Ils tournent ;; Sens opposés : ils se repoussent.
Force par mètre entre deux fils ;; $\dfrac{\mu_0i_1i_2}{2\pi d}$ ;; $\dfrac{\mu_0i_1i_2}{2\pi d^2}$ ;; $\dfrac{\mu_0i_1i_2}{d}$ ;; $\dfrac{\mu_0(i_1+i_2)}{2\pi d}$ ;; Le champ d'un fil, multiplié par le courant de l'autre.
Moment magnétique d'une spire ;; $i\,S\,\vec n$ ;; $i\,\vec B$ ;; $\dfrac iS\,\vec n$ ;; $i\,R\,\vec n$ ;; Unité : A·m².
Couple magnétique sur une spire ou un aimant ;; $\vec m\wedge\vec B$ ;; $\vec B\wedge\vec m$ ;; $\vec m\cdot\vec B$ ;; $i\,\vec m$ ;; L'aimant s'aligne sur le champ.
Énergie potentielle d'un moment magnétique ;; $-\vec m\cdot\vec B$ ;; $+\vec m\cdot\vec B$ ;; $\vec m\wedge\vec B$ ;; $\tfrac12mB^2$ ;; Minimale quand ils sont alignés.
Valeur de $\mu_0$ ;; $4\pi\cdot10^{-7}$ H/m ;; $8{,}85\cdot10^{-12}$ H/m ;; $10^{-7}$ H/m ;; $9\cdot10^9$ H/m ;; 8,85·10⁻¹², c'est $\varepsilon_0$.
Unité du champ magnétique ;; Tesla (T) ;; Weber (Wb) ;; Henry (H) ;; Farad (F) ;; Le weber est l'unité du flux.
Bobines de Helmholtz : distance entre elles ;; $R$, leur rayon ;; $2R$ ;; $R/2$ ;; N'importe laquelle ;; Le champ est presque uniforme au milieu.
Sens du champ autour d'un fil ;; Règle de la main droite : pouce selon $i$ ;; Toujours parallèle au fil ;; Vers le fil ;; Opposé au courant ;; Les doigts donnent le sens des lignes de champ.
Les lignes de champ magnétique sont ;; Toujours fermées ;; Toujours des droites ;; Issues du pôle sud ;; Radiales autour du fil ;; À l'extérieur d'un aimant, elles vont du nord vers le sud.
Position stable d'un moment magnétique ;; $\vec m$ de même sens que $\vec B$ ;; $\vec m$ opposé à $\vec B$ ;; $\vec m$ perpendiculaire à $\vec B$ ;; N'importe laquelle ;; $E_P=-mB$ est minimale. C'est la boussole.
# p11 | 2 | Ch11 | Induction | aem2-physique/td10-11-magnetisme-induction.html | 1
Flux magnétique (champ uniforme) ;; $BS\cos(\vec B,\vec n)$ ;; $BS\sin(\vec B,\vec n)$ ;; $\dfrac BS$ ;; $B\,S^2$ ;; Maximal quand le champ est perpendiculaire à la surface.
Loi de Faraday ;; $e=-\dfrac{d\Phi}{dt}$ ;; $e=\dfrac{d\Phi}{dt}$ ;; $e=-\Phi$ ;; $e=-L\,\Phi$ ;; En convention générateur. Le moins traduit la loi de Lenz.
Loi de Lenz ;; Le courant induit s'oppose à sa cause ;; Le courant induit renforce sa cause ;; Le flux est constant ;; Le champ induit est nul ;; C'est le signe moins de Faraday.
Inductance propre $L$ ;; $\Phi_p=Li$ ;; $\Phi_p=\dfrac iL$ ;; $\Phi_p=\tfrac12Li^2$ ;; $\Phi_p=L\dfrac{di}{dt}$ ;; Unité : henry.
Inductance d'un solénoïde ;; $\mu_0\dfrac{N^2S}\ell$ ;; $\mu_0\dfrac{NS}\ell$ ;; $\mu_0\dfrac{N\ell}S$ ;; $\mu_0N^2S\ell$ ;; $N$ au carré : une fois pour le champ, une fois pour le flux.
Tension d'une bobine (récepteur) ;; $u=L\dfrac{di}{dt}$ ;; $u=-L\dfrac{di}{dt}$ ;; $u=Li$ ;; $i=L\dfrac{du}{dt}$ ;; En convention récepteur, pas de signe moins.
Énergie dans une bobine ;; $\tfrac12Li^2$ ;; $Li^2$ ;; $\tfrac12Li$ ;; $\tfrac12Lu^2$ ;; Comme $\tfrac12Cu^2$ pour le condensateur.
Inductance mutuelle $M$ ;; $\Phi_{1\to2}=M\,i_1$ ;; $\Phi_{1\to2}=M\,i_2$ ;; $\Phi_{1\to2}=L_1\,i_1$ ;; $\Phi_{1\to2}=M\,i_1i_2$ ;; Le flux dans 2 créé par le courant de 1.
Transformateur parfait : tensions ;; $\dfrac{U_2}{U_1}=\dfrac{N_2}{N_1}$ ;; $\dfrac{U_2}{U_1}=\dfrac{N_1}{N_2}$ ;; $\dfrac{U_2}{U_1}=\left(\dfrac{N_2}{N_1}\right)^2$ ;; $U_1U_2=N_1N_2$ ;; Plus de spires, plus de tension.
Transformateur parfait : courants ;; $\dfrac{I_2}{I_1}=\dfrac{N_1}{N_2}$ ;; $\dfrac{I_2}{I_1}=\dfrac{N_2}{N_1}$ ;; $I_1=I_2$ ;; $\dfrac{I_2}{I_1}=N_1N_2$ ;; C'est l'inverse des tensions : la puissance est conservée.
Unité du flux magnétique ;; Weber (Wb) ;; Tesla (T) ;; Henry (H) ;; Volt (V) ;; 1 Wb = 1 T·m².
Lien entre les deux inductances mutuelles ;; $M_{12}=M_{21}$ ;; $M_{12}=-M_{21}$ ;; $M_{12}=\frac1{M_{21}}$ ;; Aucun lien ;; Un seul $M$ pour les deux bobines.
Deux bobines couplées : tension de la première ;; $u_1=L_1\dfrac{di_1}{dt}+M\dfrac{di_2}{dt}$ ;; $u_1=L_1\dfrac{di_1}{dt}$ ;; $u_1=M\dfrac{di_1}{dt}+L_1\dfrac{di_2}{dt}$ ;; $u_1=L_1i_1+Mi_2$ ;; Sa propre inductance avec son propre courant.
Un transformateur marche-t-il en continu ? ;; Non, il faut un flux variable ;; Oui, toujours ;; Oui, à forte tension ;; Oui, s'il est parfait ;; Si rien ne varie, $e=0$.
Unité de l'inductance ;; Henry (H) ;; Tesla (T) ;; Weber (Wb) ;; Farad (F) ;; $\Phi=Li$, donc 1 H = 1 Wb/A.
Type d'induction si le circuit est fixe et $\vec B$ variable ;; Neumann ;; Lorentz ;; Laplace ;; Coulomb ;; Circuit mobile dans un $\vec B$ constant : Lorentz.
# p12 | 2 | Ch11 fin | Circuit mobile (hors partiel) | aem2-physique/td10-11-magnetisme-induction.html | 0
f.é.m. d'une tige mobile sur des rails ;; $|e|=B\ell v$ ;; $|e|=B\ell i$ ;; $|e|=\dfrac{B\ell}v$ ;; $|e|=B\ell v^2$ ;; $B\ell i$, c'est la force de Laplace.
Rails de Laplace : force sur la tige ;; $iLB$ ;; $i^2LB$ ;; $\dfrac{iB}L$ ;; $qvB$ ;; Le circuit est perpendiculaire au champ.
Couplage électromécanique parfait ;; $P_{Laplace}+P_{fem}=0$ ;; $P_{Laplace}=P_{fem}$ ;; $P_{Laplace}=0$ ;; $P_{fem}=0$ ;; Ce que l'un perd, l'autre le gagne.
# q1 | 1 | Mécanique | Cinématique et dynamique | physique-chimie/cinematique.html | 0
Position en coordonnées polaires ;; $r\,\vec u_r$ ;; $r\,\vec u_r+\theta\,\vec u_\theta$ ;; $\theta\,\vec u_\theta$ ;; $r\,\vec u_\theta$ ;; $\theta$ est caché dans $\vec u_r$.
Vitesse en polaires ;; $\dot r\,\vec u_r+r\dot\theta\,\vec u_\theta$ ;; $\dot r\,\vec u_r+\dot\theta\,\vec u_\theta$ ;; $\dot r\,\vec u_r$ ;; $r\dot\theta\,\vec u_r+\dot r\,\vec u_\theta$ ;; Demandé à presque toutes les interros.
Accélération en polaires ;; $(\ddot r-r\dot\theta^2)\vec u_r+(2\dot r\dot\theta+r\ddot\theta)\vec u_\theta$ ;; $(\ddot r+r\dot\theta^2)\vec u_r+(2\dot r\dot\theta+r\ddot\theta)\vec u_\theta$ ;; $(\ddot r-r\dot\theta^2)\vec u_r+(\dot r\dot\theta+r\ddot\theta)\vec u_\theta$ ;; $\ddot r\,\vec u_r+r\ddot\theta\,\vec u_\theta$ ;; Un moins devant $r\dot\theta^2$, un 2 devant $\dot r\dot\theta$.
Dérivée de $\vec u_r$ ;; $\dot\theta\,\vec u_\theta$ ;; $-\dot\theta\,\vec u_\theta$ ;; $\dot r\,\vec u_r$ ;; $\vec0$ ;; Et $\vec u_\theta$ donne $-\dot\theta\,\vec u_r$.
Accélération d'un mouvement circulaire uniforme ;; $\dfrac{v^2}R$, vers le centre ;; $\dfrac{v^2}R$, vers l'extérieur ;; $0$ ;; $\dfrac vR$, vers le centre ;; $-R\dot\theta^2\,\vec u_r$.
2e loi de Newton ;; $\sum\vec F=m\vec a$ ;; $\sum\vec F=m\vec v$ ;; $\sum\vec F=\vec0$ ;; $\sum\vec F=\dfrac{\vec a}m$ ;; Dans un référentiel galiléen.
Force de rappel d'un ressort ;; $-k(L-L_0)\,\vec u$ ;; $+k(L-L_0)\,\vec u$ ;; $-kL\,\vec u$ ;; $-\tfrac12k(L-L_0)^2\,\vec u$ ;; $\vec u$ dans le sens de l'allongement.
Pulsation propre masse-ressort ;; $\sqrt{\dfrac km}$ ;; $\sqrt{\dfrac mk}$ ;; $\dfrac km$ ;; $2\pi\sqrt{\dfrac mk}$ ;; Ressort raide : ça oscille vite.
Frottement fluide (faible vitesse) ;; $-\lambda\vec v$ ;; $+\lambda\vec v$ ;; $-\mu\vec N$ ;; $-\lambda\vec a$ ;; Opposé à la vitesse.
Énergie potentielle élastique ;; $\tfrac12k(L-L_0)^2$ ;; $k(L-L_0)$ ;; $\tfrac12kL$ ;; $-\tfrac12k(L-L_0)^2$ ;; Toujours positive.
Pseudo-périodique si ;; $Q>\frac12$ ;; $Q=\frac12$ ;; $Q\lt\frac12$ ;; $Q=0$ ;; $Q=\frac12$ : critique. En dessous : apériodique.
# q2 | 1 | Électricité | Circuits de base | physique-chimie/electro-stationnaire.html | 0
Deux résistances en parallèle ;; $\dfrac{R_1R_2}{R_1+R_2}$ ;; $R_1+R_2$ ;; $\dfrac{R_1+R_2}{R_1R_2}$ ;; $\dfrac{R_1+R_2}2$ ;; Produit sur somme. Deux résistances égales : $\frac R2$.
Pont diviseur de tension (sortie sur $R_2$) ;; $\dfrac{R_2}{R_1+R_2}E$ ;; $\dfrac{R_1}{R_1+R_2}E$ ;; $\dfrac{R_1+R_2}{R_2}E$ ;; $\dfrac{R_1R_2}{R_1+R_2}E$ ;; Au numérateur, la résistance où on mesure.
Pont diviseur de courant (courant dans $R_1$) ;; $\dfrac{R_2}{R_1+R_2}I$ ;; $\dfrac{R_1}{R_1+R_2}I$ ;; $\dfrac{I}{R_1}$ ;; $\dfrac{R_1+R_2}{R_1}I$ ;; Au numérateur, l'autre résistance.
Courant dans un condensateur ;; $i=C\dfrac{du}{dt}$ ;; $u=C\dfrac{di}{dt}$ ;; $i=Cu$ ;; $i=\dfrac uC$ ;; La tension ne saute jamais.
Grandeur continue dans une bobine ;; L'intensité ;; La tension ;; La puissance ;; Aucune ;; Condensateur : c'est la tension.
Constante de temps d'un circuit $RC$ ;; $RC$ ;; $\dfrac1{RC}$ ;; $\dfrac RC$ ;; $\dfrac CR$ ;; En secondes.
Constante de temps d'un circuit $RL$ ;; $\dfrac LR$ ;; $RL$ ;; $\dfrac RL$ ;; $\dfrac1{RL}$ ;; En secondes.
Charge d'un condensateur sous $E$ ;; $E\left(1-e^{-t/\tau}\right)$ ;; $Ee^{-t/\tau}$ ;; $E\left(1+e^{-t/\tau}\right)$ ;; $E\,\dfrac t\tau$ ;; Part de 0, arrive à $E$.
Énergie d'un condensateur ;; $\tfrac12Cu^2$ ;; $\tfrac12Cu$ ;; $Cu^2$ ;; $\tfrac12Li^2$ ;; Bobine : $\tfrac12Li^2$.
Facteur de qualité d'un $RLC$ série ;; $\dfrac1R\sqrt{\dfrac LC}$ ;; $R\sqrt{\dfrac CL}$ ;; $\dfrac1R\sqrt{\dfrac CL}$ ;; $\dfrac1{\sqrt{LC}}$ ;; Peu de résistance, peu de pertes, grand $Q$.
Pulsation propre d'un circuit $LC$ ;; $\dfrac1{\sqrt{LC}}$ ;; $\sqrt{LC}$ ;; $\dfrac1{LC}$ ;; $\sqrt{\dfrac LC}$ ;; En rad/s.
Valeur efficace d'une sinusoïde ;; $\dfrac{U_m}{\sqrt2}$ ;; $\dfrac{U_m}2$ ;; $\sqrt2\,U_m$ ;; $U_m$ ;; 325 V d'amplitude donnent 230 V efficaces.
Déphasage de $u$ sur $i$ pour une bobine ;; $+\dfrac\pi2$ ;; $-\dfrac\pi2$ ;; $0$ ;; $\pi$ ;; La tension est en avance. Condensateur : en retard.
Théorème de Millman ;; $V=\dfrac{\sum V_i/R_i}{\sum1/R_i}$ ;; $V=\dfrac{\sum V_iR_i}{\sum R_i}$ ;; $V=\sum\dfrac{V_i}{R_i}$ ;; $V=\dfrac{\sum1/R_i}{\sum V_i/R_i}$ ;; C'est une moyenne pondérée. Demandé au DS0.
# q3 | 1 | Chimie | Acides, redox, atomes, cristaux | physique-chimie/acides-bases.html | 0
Définition du pH ;; $-\log[H_3O^+]$ ;; $\log[H_3O^+]$ ;; $-\ln[H_3O^+]$ ;; $14+\log[H_3O^+]$ ;; Logarithme décimal.
pH d'une base forte de concentration $C$ ;; $14+\log C$ ;; $-\log C$ ;; $14-\log C$ ;; $\tfrac12(pK_A-\log C)$ ;; Acide fort : $-\log C$.
pH d'un acide faible peu dissocié ;; $\tfrac12(pK_A-\log C)$ ;; $-\log C$ ;; $pK_A-\log C$ ;; $7+\tfrac12pK_A$ ;; La moitié, parce qu'il réagit peu.
Relation de Henderson ;; $pH=pK_A+\log\dfrac{[base]}{[acide]}$ ;; $pH=pK_A+\log\dfrac{[acide]}{[base]}$ ;; $pH=pK_A\times\log\dfrac{[base]}{[acide]}$ ;; $pH=\dfrac{pK_A}{[base]}$ ;; Base en haut : plus de base, pH plus grand.
À la demi-équivalence (acide faible) ;; $pH=pK_A$ ;; $pH=7$ ;; $pH=\tfrac12pK_A$ ;; $pH=14$ ;; Autant d'acide que de base.
Produit ionique de l'eau à 25 °C ;; $10^{-14}$ ;; $10^{-7}$ ;; $14$ ;; $10^{14}$ ;; $K_e=[H_3O^+][HO^-]$.
Une oxydation, c'est ;; Une perte d'électrons ;; Un gain d'électrons ;; Une perte de protons ;; Un gain de protons ;; Elle a lieu à l'anode.
Loi de Nernst à 25 °C ;; $E=E^0+\dfrac{0{,}06}n\log\dfrac{[Ox]}{[Red]}$ ;; $E=E^0-\dfrac{0{,}06}n\log\dfrac{[Ox]}{[Red]}$ ;; $E=E^0+0{,}06\,n\log\dfrac{[Ox]}{[Red]}$ ;; $E=E^0+\dfrac{0{,}06}n\ln\dfrac{[Ox]}{[Red]}$ ;; Oxydant en haut, divisé par le nombre d'électrons.
Énergie des niveaux de l'hydrogène ;; $-\dfrac{13{,}6}{n^2}$ eV ;; $-\dfrac{13{,}6}n$ eV ;; $\dfrac{13{,}6}{n^2}$ eV ;; $-13{,}6\,n^2$ eV ;; Négative : l'électron est lié.
Ordre de remplissage (Klechkowski) ;; $1s\,2s\,2p\,3s\,3p\,4s\,3d$ ;; $1s\,2s\,2p\,3s\,3p\,3d\,4s$ ;; $1s\,2s\,3s\,2p\,3p\,4s\,3d$ ;; $1s\,2p\,2s\,3s\,3p\,4s\,3d$ ;; La $4s$ passe avant la $3d$.
Atomes par maille cubique à faces centrées ;; $4$ ;; $2$ ;; $1$ ;; $14$ ;; $8\times\frac18+6\times\frac12$. Cubique centrée : 2.
Contact dans une maille cubique à faces centrées ;; $a\sqrt2=4R$ ;; $a\sqrt3=4R$ ;; $a=2R$ ;; $a=4R$ ;; Sur la diagonale d'une face.
Compacité d'une maille cubique à faces centrées ;; $0{,}74$ ;; $0{,}68$ ;; $0{,}52$ ;; $1$ ;; Cubique centrée : 0,68. Cubique simple : 0,52.
# q4 | 1 | Thermo | Thermodynamique | physique-chimie/thermodynamique-1.html | 0
Loi des gaz parfaits ;; $pV=nRT$ ;; $pT=nRV$ ;; $pV=\dfrac{nR}T$ ;; $pV=RT$ ;; Pa, m³, mol, K.
Travail des forces de pression ;; $-\displaystyle\int p_{ext}\,dV$ ;; $+\displaystyle\int p_{ext}\,dV$ ;; $-\displaystyle\int V\,dp$ ;; $p\,V$ ;; Compression : travail reçu positif.
Premier principe ;; $\Delta U=W+Q$ ;; $\Delta U=W-Q$ ;; $\Delta U=Q$ ;; $\Delta U=0$ ;; Tout ce que le système reçoit est compté en plus.
Énergie interne d'un gaz parfait monoatomique ;; $\tfrac32nRT$ ;; $\tfrac52nRT$ ;; $nRT$ ;; $\tfrac12nRT$ ;; Diatomique : $\frac52nRT$.
Loi de Laplace ;; $pV^\gamma=$ constante ;; $p^\gamma V=$ constante ;; $pV=$ constante ;; $TV^\gamma=$ constante ;; Adiabatique réversible, gaz parfait.
Relation de Mayer ;; $C_p-C_v=nR$ ;; $C_v-C_p=nR$ ;; $C_p+C_v=nR$ ;; $\dfrac{C_p}{C_v}=nR$ ;; Le rapport, c'est $\gamma$.
Transformation adiabatique ;; $Q=0$ ;; $W=0$ ;; $\Delta T=0$ ;; $\Delta p=0$ ;; Pas de transfert thermique, mais $T$ peut changer.
Inégalité de Clausius (deux sources) ;; $\dfrac{Q_C}{T_C}+\dfrac{Q_F}{T_F}\le0$ ;; $\dfrac{Q_C}{T_C}+\dfrac{Q_F}{T_F}\ge0$ ;; $Q_C+Q_F\le0$ ;; $\dfrac{T_C}{Q_C}+\dfrac{T_F}{Q_F}\le0$ ;; Égalité si le cycle est réversible.
Rendement de Carnot d'un moteur ;; $1-\dfrac{T_F}{T_C}$ ;; $1-\dfrac{T_C}{T_F}$ ;; $\dfrac{T_F}{T_C}$ ;; $\dfrac{T_C}{T_C-T_F}$ ;; Températures en kelvins.
Efficacité d'un réfrigérateur ;; $\dfrac{Q_F}W$ ;; $\dfrac W{Q_F}$ ;; $\dfrac{-Q_C}W$ ;; $\dfrac{Q_C}{Q_F}$ ;; Ce qui est utile : la chaleur prise au froid.
`;
