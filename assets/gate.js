/* Lien « Documents donnés » : la page (images chargées tardivement) change de hauteur
   pendant le scroll lisse, qui s'arrête trop haut. On recale jusqu'à stabilisation. */
(function () {
  "use strict";
  function goDocs() {
    var el = document.getElementById("docs");
    if (!el) return;
    var tries = 0;
    function fix() {
      var de = document.documentElement;
      var top = el.getBoundingClientRect().top + window.pageYOffset - 70;
      var max = de.scrollHeight - window.innerHeight;
      de.style.scrollBehavior = "auto";
      window.scrollTo(0, Math.max(0, Math.min(top, max)));
      de.style.scrollBehavior = "";
      if (++tries < 12) setTimeout(fix, 150);
    }
    fix();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#docs"]');
    if (!a) return;
    e.preventDefault();
    if (history.replaceState) history.replaceState(null, "", "#docs");
    goDocs();
  });
  if (location.hash === "#docs") window.addEventListener("load", goDocs);
})();

(function () {
  "use strict";
  var STORAGE_KEY = "revecam_unlocked_v2"; // v2 : tout le monde repasse une fois par l'écran d'entrée
  var ACCES = "revecam_acces_v2";
  var NOM = "revecam_nom_v1";
  var APPAREILS = ["PC", "PC 2", "Téléphone", "Tablette"];
  var SERVEUR = "https://compteur-revision.coupatneo.workers.dev";
  var DOSSIER = document.currentScript.src.replace(/[^/]*$/, "");
  var HASH = "eb19f36706215dd9a753ac08fe013ebc84c56130848f0d9f599f258363a660eb";

  // Compteur de visites : seulement une fois le mot de passe accepté.
  function compter() {
    var s = document.createElement("script");
    s.src = DOSSIER + "compteur.js?v=3";
    document.head.appendChild(s);
  }

  function reveal() {
    document.body.style.visibility = "visible";
  }

  // Déconnexion : bouton de la barre du haut, ou ?deconnexion au bout de l'adresse.
  function oublier() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ACCES);
  }
  if (/[?&]deconnexion\b/.test(location.search)) {
    oublier();
    history.replaceState(null, "", location.pathname);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var marque = document.querySelector(".nav-main .brand");
    if (!marque) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "nav-btn nav-sortie";
    b.textContent = "Se déconnecter";
    b.addEventListener("click", function () { oublier(); location.reload(); });
    marque.after(b);
  });

  localStorage.removeItem("revecam_unlocked_v1");
  localStorage.removeItem("revecam_acces_v1");

  var moi = null;
  try { moi = JSON.parse(localStorage.getItem(NOM)); } catch (e) { /* à redemander */ }

  if (localStorage.getItem(STORAGE_KEY) === "1" && moi) {
    reveal();
    compter();
    return;
  }

  function sha256Hex(str) {
    var enc = new TextEncoder().encode(str);
    return crypto.subtle.digest("SHA-256", enc).then(function (buf) {
      return Array.prototype.map
        .call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, "0");
        })
        .join("");
    });
  }

  var overlay = document.createElement("div");
  overlay.id = "gate-overlay";
  overlay.innerHTML =
    '<div class="gate-box">' +
    '<div class="gate-icon">🔒</div>' +
    "<h2>Accès protégé</h2>" +
    "<p>Ce site est réservé aux personnes ayant acheté l’accès.</p>" +
    '<label for="gate-pw">Mot de passe</label><input type="password" id="gate-pw" autocomplete="off">' +
    '<label for="gate-nom">Ton nom</label><input type="text" id="gate-nom" maxlength="40" placeholder="Ex. : Léa M." autocomplete="off">' +
    '<label for="gate-app">Ton appareil</label><select id="gate-app">' +
    APPAREILS.map(function (a) { return "<option>" + a + "</option>"; }).join("") + "</select>" +
    '<button id="gate-btn" type="button">Entrer</button>' +
    '<p id="gate-err" class="gate-err" role="alert"></p>' +
    '<p class="gate-note">Ton nom et ton appareil servent à savoir qui utilise le site.</p>' +
    "</div>";
  document.body.appendChild(overlay);
  var style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = DOSSIER + "gate.css?v=1";
  style.onload = style.onerror = function () { reveal(); pwInput.focus(); };
  document.head.appendChild(style);

  var pwInput = document.getElementById("gate-pw");
  var nomInput = document.getElementById("gate-nom");
  var appInput = document.getElementById("gate-app");
  nomInput.value = moi ? moi.nom : "";
  appInput.value = moi ? moi.appareil : /iPad|Tablet/i.test(navigator.userAgent) ? "Tablette"
    : /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Téléphone" : "PC";
  var err = document.getElementById("gate-err");

  function nomPropre() { return nomInput.value.replace(/\s+/g, " ").trim(); }

  function ouvrir() {
    localStorage.setItem(NOM, JSON.stringify({ nom: nomPropre(), appareil: appInput.value }));
    localStorage.setItem(STORAGE_KEY, "1");
    overlay.remove();
    compter();
  }

  function refuser() {
    err.textContent = "Mot de passe incorrect.";
    pwInput.value = "";
    pwInput.focus();
  }

  function tryUnlock() {
    var val = pwInput.value;
    err.textContent = "";
    if (!val) { pwInput.focus(); return; }
    if (!/\p{L}.*\p{L}/u.test(nomPropre())) {
      err.textContent = "Écris ton nom.";
      nomInput.focus();
      return;
    }
    sha256Hex(val).then(function (h) {
      if (h === HASH) {
        ouvrir();
        return;
      }
      // Sinon, vérification par le serveur.
      return fetch(SERVEUR + "/acces", { method: "POST", credentials: "omit", body: val.trim() })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (r) {
          if (!r) return refuser();
          localStorage.setItem(ACCES, r.cle);
          ouvrir();
        });
    }).catch(refuser);
  }

  document.getElementById("gate-btn").addEventListener("click", tryUnlock);
  [pwInput, nomInput, appInput].forEach(function (champ) {
    champ.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); tryUnlock(); }
    });
  });
})();
