/* Lecture confortable + mode examen (optionnel).
   Une page l'active en chargeant ce script APRÈS nav.js. Rien d'autre à modifier dans la page.
   - sommaire fixe à gauche (grand écran), barre de progression en haut ;
   - onglet « Vidéos seulement » (pages qui ont des vidéos) ;
   - case « Mode examen » : cache chaque réponse (tout ce qui suit une question .q), un clic l'affiche. */
(function () {
  "use strict";
  var body = document.body;
  body.classList.add("lecture");
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // 1) Regrouper chaque réponse dans un bloc .reponse
  function blanc(n) { return n.nodeType === 8 || (n.nodeType === 3 && !n.textContent.trim()); }
  function enonce(n) { return n.nodeType === 1 && n.matches("figure, .enonce, .enonce-img"); }
  document.querySelectorAll(".exo-body").forEach(function (corps) {
    var groupe = null, debut = true;
    Array.prototype.slice.call(corps.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n.classList.contains("q")) { groupe = null; debut = false; return; }
      if (debut) {
        if (blanc(n) || enonce(n)) return;   // l'énoncé reste toujours visible
        debut = false;                        // exercice sans question numérotée
      }
      if (!groupe) {
        if (blanc(n)) return;
        groupe = document.createElement("div");
        groupe.className = "reponse";
        corps.insertBefore(groupe, n);
      }
      groupe.appendChild(n);
    });
  });

  // 2) Case « Mode examen » (mémorisée sur cet appareil)
  var CLE = "revecam_examen";
  function lire() { try { return localStorage.getItem(CLE) === "1"; } catch (e) { return false; } }
  function ecrire(v) { try { localStorage.setItem(CLE, v ? "1" : "0"); } catch (e) {} }
  // bouton flottant en bas à droite : accessible partout dans la page (seulement s'il y a des réponses)
  var aDesReponses = !!document.querySelector(".reponse");
  var lab = document.createElement("label");
  if (!aDesReponses) lab.hidden = true;
  lab.className = "examen-toggle";
  lab.innerHTML = '<input type="checkbox"> Mode examen';
  body.appendChild(lab);
  var box = lab.querySelector("input");
  function appliquer(v) {
    body.classList.toggle("examen", v);
    if (!v) document.querySelectorAll(".reponse.vue").forEach(function (r) { r.classList.remove("vue"); });
  }
  box.checked = lire();
  appliquer(box.checked);
  box.addEventListener("change", function () { ecrire(box.checked); appliquer(box.checked); });
  document.addEventListener("click", function (e) {
    if (!body.classList.contains("examen")) return;
    var r = e.target.closest(".reponse");
    if (r && !r.classList.contains("vue")) { r.classList.add("vue"); e.preventDefault(); }
  });

  // 3) Barre de progression de lecture
  var prog = document.createElement("div");
  prog.className = "lecture-progres";
  body.appendChild(prog);
  function majProg() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? Math.min(100, h.scrollTop / max * 100) : 0) + "%";
  }

  // 4) Sommaire fixe (sections + exercices)
  // Toujours accessible : barre fixe sur grand écran, tiroir + bouton « Sommaire » sinon.
  var secs = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var som = null, compteur = 0;
  if (secs.length > 1) {
    som = document.createElement("nav");
    som.className = "lecture-sommaire";
    var html = '<div class="ls-titre">Sommaire</div>';
    function texteTete(h) {
      return h.firstChild && h.firstChild.nodeType === 3 && h.firstChild.textContent.trim()
        ? h.firstChild.textContent : h.textContent;
    }
    secs.forEach(function (s) {
      var t = s.querySelector("h2, .memo-head");
      var tete0 = s.querySelector(".exo-head");
      // section sans titre h2 (ex. une section par exercice) : le titre de l'exercice sert d'entrée
      var label = t ? t.textContent : (tete0 ? texteTete(tete0) : "");
      if (!label.trim()) return;
      html += '<a href="#' + s.id + '" data-id="' + s.id + '">' + esc(label.trim()) + "</a>";
      // sous-parties : titres du cours (h3) et exercices, dans l'ordre de la page
      s.querySelectorAll("h3, .exo-card").forEach(function (el) {
        if (el.tagName === "H3" && el.closest(".exo-card, .memo-sheet")) return;
        if (!t && el.classList.contains("exo-card") && el.querySelector(".exo-head") === tete0) return;
        var txt;
        if (el.classList.contains("exo-card")) {
          var h = el.querySelector(".exo-head");
          if (!h) return;
          txt = texteTete(h);
        } else {
          txt = el.textContent;
        }
        if (!el.id) el.id = "som-" + (++compteur);
        html += '<a class="ls-sous" href="#' + el.id + '">' + esc(txt.trim()) + "</a>";
      });
    });
    som.innerHTML = html;
    body.appendChild(som);
    body.classList.add("avec-sommaire");
    var btnSom = document.createElement("button");
    btnSom.type = "button";
    btnSom.className = "sommaire-btn";
    btnSom.textContent = "☰ Sommaire";
    body.appendChild(btnSom);
    btnSom.addEventListener("click", function (e) { e.stopPropagation(); som.classList.toggle("ouvert"); });
    som.addEventListener("click", function (e) { if (e.target.closest("a")) som.classList.remove("ouvert"); });
    document.addEventListener("click", function (e) {
      if (som.classList.contains("ouvert") && !e.target.closest(".lecture-sommaire")) som.classList.remove("ouvert");
    });
  }
  function majSommaire() {
    if (!som) return;
    var y = innerHeight * 0.3, actif = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top < y) actif = s.id; });
    som.querySelectorAll("a[data-id]").forEach(function (a) {
      var on = a.getAttribute("data-id") === actif;
      if (on && !a.classList.contains("actif")) som.scrollTop = Math.max(0, a.offsetTop - 60);  // garde la partie en cours visible
      a.classList.toggle("actif", on);
    });
  }

  addEventListener("scroll", function () { majProg(); majSommaire(); }, { passive: true });
  addEventListener("resize", majProg);
  majProg(); majSommaire();

  // Longues vidéos : un clic sur un passage lance le lecteur du même bloc, on remonte dessus
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[target^="entiere-"]');
    if (a) a.closest(".video-exo").querySelector(".video-yt").scrollIntoView({ block: "center", behavior: "instant" });
  });

  // 5) Onglet « Vidéos seulement » : les vidéos de la page, dans le même ordre (adresse : page.html#videos)
  var princ = document.querySelector("main"), menu = document.querySelector(".subnav");
  var vids = princ ? Array.prototype.slice.call(princ.querySelectorAll("video, .video-yt iframe")) : [];
  if (vids.length && menu) (function () {
    var vue = null, onglet = document.createElement("a");
    onglet.className = "onglet-videos";
    menu.insertBefore(onglet, menu.firstChild);

    function groupe(el) {
      if (el.closest("#video-chapitre")) return "Tout en une vidéo";
      if (el.closest("#videos-bases")) return "Les bases";
      if (el.closest("#methode, #methodes")) return "Les méthodes";
      if (el.closest('[id^="video-cours"], #cours')) return "Le cours";
      return "Les exercices";
    }
    function titre(el) {
      var b = el.closest(".video-exo"), d = el.closest("details");
      var t = b ? b.querySelector("p") : d ? d.querySelector("summary") : null;
      if (t) return t.innerHTML;
      var s = el.closest("section"), h = s && s.querySelector("h2"), l = s && s.querySelector(".lead");
      var m = l && l.textContent.match(/\d+ min \d+/);
      return h ? h.innerHTML + (m ? " (" + m[0] + ")" : "") : "Vidéo";
    }
    function voisins() {
      var ici = location.pathname, r = "";
      (window.CATALOGUE ? CATALOGUE.matieres : []).forEach(function (m) {
        m.annees.forEach(function (a) {
          var L = a.chapitres.filter(function (c) { return c.v; });
          var i = L.findIndex(function (c) { return ici.slice(-c.url.length) === c.url; });
          if (i < 0 || r) return;
          [[L[i - 1], "← "], [L[i + 1], ""]].forEach(function (x) {
            if (x[0]) r += '<a href="../' + x[0].url + '#videos">' + (x[1] || "") + "Vidéos " + esc(x[0].n + " · " + x[0].titre) + (x[1] ? "" : " →") + "</a>";
          });
        });
      });
      return r ? '<nav class="vv-voisins">' + r + "</nav>" : "";
    }
    function construire() {
      var h1 = document.querySelector("h1"), total = 0, vus = {}, n = 0, dernier = "", grille = null;
      vue = document.createElement("div");
      vue.id = "vue-videos";
      vids.forEach(function (el) {
        var src = el.tagName === "VIDEO" ? el.querySelector("source").getAttribute("src") : el.getAttribute("src");
        if (vus[src]) return;                       // même vidéo affichée deux fois dans la page
        vus[src] = 1; n++;
        var g = groupe(el), t = titre(el), m = t.match(/(\d+) min (\d+)/);
        if (m && !el.closest("#video-chapitre")) total += 60 * m[1] + +m[2];
        if (g !== dernier) {
          var h = document.createElement("h2");
          h.textContent = dernier = g;
          vue.appendChild(h);
          grille = document.createElement("div");
          grille.className = "vv-grille";
          vue.appendChild(grille);
        }
        var c = document.createElement("div"), tete = el.closest(".exo-card") && el.closest(".exo-card").querySelector(".exo-head");
        c.className = "vv-carte";
        c.innerHTML = (tete ? '<div class="vv-exo">' + esc((tete.firstChild.nodeType === 3 && tete.firstChild.textContent.trim() || tete.textContent).trim()) + "</div>" : "") +
          '<p class="vv-titre">' + t + '</p><button type="button" class="vv-lien">Voir dans la page</button>';
        c.insertBefore((el.tagName === "VIDEO" ? el : el.parentNode).cloneNode(true), c.lastChild);
        c.lastChild.addEventListener("click", function () { quitter(el); });
        grille.appendChild(c);
      });
      var tetiere = document.createElement("div");
      tetiere.innerHTML = '<h1 class="vv-h1">🎬 ' + (h1 ? h1.innerHTML : "Vidéos") + '</h1><p class="vv-total">' + n + (n > 1 ? " vidéos" : " vidéo") +
        (total ? ", " + Math.round(total / 60) + " min de vidéos courtes" : "") + "</p>";
      vue.insertBefore(tetiere, vue.firstChild);
      vue.insertAdjacentHTML("beforeend", voisins());
      princ.insertBefore(vue, princ.firstChild);
    }
    function afficher(v) {
      if (v === !!vue) return;
      if (v) {
        vids.forEach(function (el) { if (el.tagName === "VIDEO") el.pause(); });
        if (document.activeElement && document.activeElement.tagName === "IFRAME") document.activeElement.src += "";  // coupe la vidéo YouTube en cours
        construire();
      } else { vue.remove(); vue = null; }
      body.classList.toggle("videos-seules", v);
      etiquette();
      scrollTo({ top: 0, behavior: "instant" });
      majProg();
    }
    function etiquette() {
      onglet.textContent = vue ? "← Toute la page" : "🎬 Vidéos seulement";
      onglet.setAttribute("href", vue ? "#" : "#videos");
    }
    function quitter(el) {
      history.pushState(null, "", location.pathname + location.search);
      afficher(false);
      if (!el) return;
      for (var d = el.closest("details"); d; d = d.parentNode.closest("details")) d.open = true;
      (el.closest(".video-exo") || el).scrollIntoView({ block: "center", behavior: "instant" });
    }
    onglet.addEventListener("click", function (e) { if (vue) { e.preventDefault(); quitter(); } });
    function suivre() {
      var v = location.hash === "#videos";
      if (v === !!vue) return;
      afficher(v);
      var c = !v && location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (c) c.scrollIntoView();
    }
    addEventListener("hashchange", suivre);
    addEventListener("popstate", suivre);
    etiquette();
    suivre();
  })();
})();
