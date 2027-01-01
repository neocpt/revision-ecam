/* QCM « par cœur » : lit les questions de phys.js, math.js et sii.js.
   Lien direct possible : qcm.html?m=math&c=m5,m6 */
(function () {
  "use strict";
  var NOMS = { phys: "Physique", math: "Maths", sii: "SI" };
  var PERIODES = [["partiel", "Partiels de janvier"], ["2", "Toute la 2e année"], ["1", "Bases de 1re année"]];
  var CLE = "revecam_qcm_v1";
  var boite = document.getElementById("qcm");
  var chapitres = [];
  var memoire = lireMemoire();
  var reglage = { periode: "partiel", matiere: "tout", nb: 20, retires: {} };
  var partie = null;

  Object.keys(NOMS).forEach(function (m) {
    var chap = null;
    (window.QCM && window.QCM[m] || "").split("\n").forEach(function (l) {
      if (!l.trim()) return;
      if (l.charAt(0) === "#") {
        var h = l.slice(2).split(" | ");
        chap = { m: m, id: h[0], annee: h[1], num: h[2], titre: h[3], url: h[4], partiel: h[5].trim() === "1", q: [] };
        chapitres.push(chap);
      } else {
        var c = l.split(" ;; ");
        chap.q.push({ chap: chap, q: c[0], r: c.slice(1, 5), a: c[5], cle: chap.id + "|" + c[0] });
      }
    });
  });

  function lireMemoire() {
    try { var x = JSON.parse(localStorage.getItem(CLE)) || {}; return { ratees: x.ratees || {}, vues: x.vues || {} }; }
    catch (e) { return { ratees: {}, vues: {} }; }
  }
  function garder() { try { localStorage.setItem(CLE, JSON.stringify(memoire)); } catch (e) { /* navigation privée */ } }

  /* Crée un élément ; le texte passe par textContent et les $…$ par KaTeX. */
  function el(nom, classe, texte, parent) {
    var e = document.createElement(nom);
    if (classe) e.className = classe;
    if (texte != null) ecrire(e, texte);
    if (parent) parent.appendChild(e);
    return e;
  }
  function ecrire(e, texte) {
    String(texte).split("$").forEach(function (bout, i) {
      if (!bout) return;
      if (i % 2 === 0) { e.appendChild(document.createTextNode(bout)); return; }
      var s = document.createElement("span");
      if (window.katex) window.katex.render(bout, s, { throwOnError: false });
      else s.textContent = bout;
      e.appendChild(s);
    });
  }
  function bouton(classe, texte, parent, action) {
    var b = el("button", classe, texte, parent);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  }
  function melanger(t) {
    t = t.slice();
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; }
    return t;
  }

  function visibles() {
    return chapitres.filter(function (c) {
      return (reglage.matiere === "tout" || c.m === reglage.matiere) &&
        (reglage.periode === "partiel" ? c.partiel : c.annee === reglage.periode);
    });
  }
  function retenus() { return visibles().filter(function (c) { return !reglage.retires[c.id]; }); }
  function questions(liste) { return liste.reduce(function (t, c) { return t.concat(c.q); }, []); }
  function ratees() {
    return questions(chapitres).filter(function (q) { return memoire.ratees[q.cle]; });
  }

  function groupe(titre) {
    var d = el("section", "qcm-bloc", null, boite);
    el("h2", "", titre, d);
    return el("div", "qcm-choix", null, d);
  }
  function option(parent, texte, actif, action, classe) {
    var b = bouton(classe || "", texte, parent, action);
    b.setAttribute("aria-pressed", actif ? "true" : "false");
    return b;
  }

  function accueil() {
    partie = null;
    boite.textContent = "";
    el("h1", "title", "QCM par cœur", boite);
    el("p", "lead", "Une question, quatre réponses, la correction tout de suite. Les questions ratées reviennent à la fin.", boite);

    var g = groupe("Programme");
    PERIODES.forEach(function (p) {
      option(g, p[1], reglage.periode === p[0], function () { reglage.periode = p[0]; reglage.retires = {}; accueil(); });
    });
    g = groupe("Matière");
    option(g, "Toutes", reglage.matiere === "tout", function () { reglage.matiere = "tout"; accueil(); });
    Object.keys(NOMS).forEach(function (m) {
      option(g, NOMS[m], reglage.matiere === m, function () { reglage.matiere = m; accueil(); }, "qcm-" + m);
    });
    if (reglage.matiere !== "tout") {
      g = groupe("Chapitres (touche pour enlever ou remettre)");
      visibles().forEach(function (c) {
        var b = option(g, c.num + " · " + c.titre + " ", !reglage.retires[c.id], function () {
          if (reglage.retires[c.id]) delete reglage.retires[c.id]; else reglage.retires[c.id] = 1;
          accueil();
        }, "qcm-" + c.m);
        el("small", "", String(c.q.length), b);
      });
      var tousRetires = !retenus().length;
      option(g, tousRetires ? "Tout remettre" : "Tout enlever", false, function () {
        reglage.retires = {};
        if (!tousRetires) visibles().forEach(function (c) { reglage.retires[c.id] = 1; });
        accueil();
      });
    }
    var choix = questions(retenus());
    g = groupe("Nombre de questions");
    [10, 20, 40, 0].forEach(function (n) {
      option(g, n ? String(n) : "Toutes (" + choix.length + ")", reglage.nb === n, function () { reglage.nb = n; accueil(); });
    });

    var a = el("div", "qcm-actions", null, boite);
    bouton("qcm-go", "Commencer", a, function () { lancer(choix, reglage.nb); }).disabled = !choix.length;
    bouton("qcm-lien", "Lire d'abord la liste", a, liste).disabled = !choix.length;
    var r = ratees();
    if (r.length) bouton("qcm-lien", "Revoir mes erreurs (" + r.length + ")", a, function () { lancer(r, 0); });
  }

  function lancer(choix, nb) {
    /* Les questions les moins vues passent d'abord. */
    var t = melanger(choix).sort(function (x, y) { return (memoire.vues[x.cle] || 0) - (memoire.vues[y.cle] || 0); });
    if (nb) t = t.slice(0, nb);
    t = melanger(t);
    partie = { file: t, total: t.length, faites: 0, bonnes: 0, erreurs: [], reprise: false };
    poser();
  }

  function poser() {
    var p = partie, q = p.file[0];
    if (!q) { bilan(); return; }
    boite.textContent = "";
    var tete = el("div", "qcm-tete", null, boite);
    el("span", "", p.faites < p.total ? "Question " + (p.faites + 1) + " sur " + p.total
      : "On reprend les erreurs : encore " + p.file.length, tete);
    bouton("", "Arrêter", tete, function () { if (p.faites) bilan(); else accueil(); });
    var carte = el("div", "qcm-carte qcm-" + q.chap.m, null, boite);
    el("div", "qcm-chap", NOMS[q.chap.m] + " · " + q.chap.num + " · " + q.chap.titre, carte);
    el("div", "qcm-question", q.q, carte);
    var grille = el("div", "qcm-rep", null, carte);
    var retour = el("div", "qcm-retour", null, carte);
    retour.setAttribute("aria-live", "polite");
    p.repondu = false;
    p.boutons = melanger([0, 1, 2, 3]).map(function (k, i) {
      var b = bouton("", null, grille, function () { repondre(k, b); });
      el("span", "n", String(i + 1), b);
      el("span", "t", q.r[k], b);
      b.dataset.k = k;
      return b;
    });

    function repondre(k, b) {
      if (p.repondu) return;
      p.repondu = true;
      var premiere = p.faites < p.total, ok = k === 0;
      p.file.shift();
      if (premiere) { p.faites++; memoire.vues[q.cle] = (memoire.vues[q.cle] || 0) + 1; }
      if (ok) {
        if (premiere) { p.bonnes++; delete memoire.ratees[q.cle]; }
      } else {
        if (premiere) p.erreurs.push(q);
        memoire.ratees[q.cle] = 1;
        p.file.push(q);
      }
      garder();
      p.boutons.forEach(function (x) {
        x.disabled = true;
        if (x.dataset.k === "0") x.classList.add("juste");
      });
      if (!ok) b.classList.add("faux");
      var t = el("p", "", null, retour);
      el("b", ok ? "oui" : "non", ok ? "Juste. " : "Faux. ", t);
      ecrire(t, q.a);
      p.suite = bouton("qcm-go", p.file.length ? "Suivante" : "Voir le bilan", retour, poser);
      p.suite.focus({ preventScroll: true });
      p.suite.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    window.scrollTo(0, 0);
  }

  function lignes(qs) {
    var ul = el("ul", "qcm-liste", null, boite);
    qs.forEach(function (q) {
      var li = el("li", "", null, ul);
      el("span", "", q.q, li);
      el("span", "r", q.r[0], li);
      el("span", "a", q.a, li);
    });
  }

  function bilan() {
    var p = partie;
    partie = null;
    boite.textContent = "";
    el("h1", "title", "Bilan", boite);
    el("p", "qcm-score", p.bonnes + " / " + p.faites, boite);
    el("p", "lead", p.erreurs.length ? "du premier coup. Voici les réponses à revoir :" : "du premier coup. Aucune erreur.", boite);
    if (p.erreurs.length) lignes(p.erreurs);
    var a = el("div", "qcm-actions", null, boite);
    if (p.erreurs.length) bouton("qcm-go", "Refaire ces questions", a, function () { lancer(p.erreurs, 0); });
    bouton(p.erreurs.length ? "qcm-lien" : "qcm-go", "Nouveau QCM", a, accueil);
    window.scrollTo(0, 0);
  }

  function liste() {
    boite.textContent = "";
    var tete = el("div", "qcm-tete", null, boite);
    bouton("", "Retour aux réglages", tete, accueil);
    el("h1", "title", "À savoir par cœur", boite);
    retenus().forEach(function (c) {
      var h = el("h2", "qcm-titre", NOMS[c.m] + " · " + c.num + " · " + c.titre, boite);
      var l = el("a", "", "Ouvrir le chapitre", h);
      l.href = c.url;
      lignes(c.q);
    });
    var a = el("div", "qcm-actions", null, boite);
    bouton("qcm-go", "Commencer le QCM", a, function () { lancer(questions(retenus()), reglage.nb); });
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", function (e) {
    if (!partie || partie.repondu || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    var b = /^[1-4]$/.test(e.key) && partie.boutons && partie.boutons[+e.key - 1];
    if (b) { e.preventDefault(); b.click(); }
  });

  var url = new URLSearchParams(location.search);
  if (NOMS[url.get("m")]) reglage.matiere = url.get("m");
  if (url.get("c")) {
    var voulus = url.get("c").split(","), vus = chapitres.filter(function (c) { return voulus.indexOf(c.id) >= 0; });
    if (vus.length) {
      reglage.matiere = vus[0].m;
      reglage.periode = vus.every(function (c) { return c.partiel; }) ? "partiel" : vus[0].annee;
      visibles().forEach(function (c) { if (voulus.indexOf(c.id) < 0) reglage.retires[c.id] = 1; });
    }
  }
  accueil();
})();
