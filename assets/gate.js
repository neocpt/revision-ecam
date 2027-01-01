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
  var CONTACT = "neo.coupat@ecam.fr";
  var NOM = "revecam_nom_v1";
  var APPAREILS = ["PC", "PC 2", "Téléphone", "Tablette"];
  var SERVEUR = "https://compteur-revision.coupatneo.workers.dev";
  var DOSSIER = document.currentScript.src.replace(/[^/]*$/, "");
  var HASH = "eb19f36706215dd9a753ac08fe013ebc84c56130848f0d9f599f258363a660eb";

  // Compteur de visites : seulement une fois le mot de passe accepté.
  function compter() {
    var s = document.createElement("script");
    s.src = DOSSIER + "compteur.js?v=4";
    document.head.appendChild(s);
  }

  function reveal() {
    document.body.style.visibility = "visible";
  }

  // Déconnexion : bouton de la barre du haut, ou ?deconnexion au bout de l'adresse.
  function oublier() {
    localStorage.removeItem(STORAGE_KEY);
    var cle = localStorage.getItem(ACCES);
    if (cle) {
      localStorage.removeItem(ACCES);
      fetch(SERVEUR + "/sortie", { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, body: cle }).catch(function () {});
    }
    try { // le nom reste proposé, jamais le numéro (ordinateur partagé)
      var m = JSON.parse(localStorage.getItem(NOM));
      if (m) { delete m.tel; localStorage.setItem(NOM, JSON.stringify(m)); }
    } catch (e) { /* rien à nettoyer */ }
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

  if (localStorage.getItem(STORAGE_KEY) === "1" && moi && moi.tel) {
    reveal();
    compter();
    return;
  }
  oublier();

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
    '<label for="gate-tel">Ton numéro de téléphone</label><input type="tel" id="gate-tel" maxlength="20" placeholder="06 12 34 56 78" autocomplete="off">' +
    '<label for="gate-app">Ton appareil</label><select id="gate-app">' +
    APPAREILS.map(function (a) { return "<option>" + a + "</option>"; }).join("") + "</select>" +
    '<button id="gate-btn" type="button">Entrer</button>' +
    '<p id="gate-err" class="gate-err" role="alert"></p>' +
    '<p class="gate-note"><a id="gate-oubli" href="mailto:' + CONTACT + "?subject=" + encodeURIComponent("Mot de passe oublié (site de révision)") +
      "&body=" + encodeURIComponent("Salut,\n\nJ'ai oublié le mot de passe du site de révision.\n\nMon nom : ") + '">Mot de passe oublié ?</a>' +
      '<span id="gate-contact" hidden><br>Écris à ' + CONTACT + "</span></p>" +
    '<p class="gate-note">Ces infos servent seulement à savoir qui utilise le site et à pouvoir te contacter.</p>' +
    "</div>";
  document.body.appendChild(overlay);
  var style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = DOSSIER + "gate.css?v=2";
  style.onload = style.onerror = function () { reveal(); pwInput.focus(); };
  document.head.appendChild(style);

  var pwInput = document.getElementById("gate-pw");
  var nomInput = document.getElementById("gate-nom");
  var telInput = document.getElementById("gate-tel");
  var appInput = document.getElementById("gate-app");
  nomInput.value = moi ? moi.nom : "";
  appInput.value = moi ? moi.appareil : /iPad|Tablet/i.test(navigator.userAgent) ? "Tablette"
    : /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Téléphone" : "PC";
  var err = document.getElementById("gate-err");

  function nomPropre() { return nomInput.value.replace(/\s+/g, " ").trim(); }

  // « 06.12.34.56.78 » ou « +33 6 12… » → 0612345678 ; numéro étranger → +…
  function telPropre() {
    var t = telInput.value.replace(/[\s.()\-]/g, "").replace(/^00/, "+").replace(/^\+330?/, "0");
    return /^(0[1-9]\d{8}|\+[1-9]\d{7,14})$/.test(t) ? t : "";
  }

  function ouvrir() {
    localStorage.setItem(NOM, JSON.stringify({ nom: nomPropre(), tel: telPropre(), appareil: appInput.value }));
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
    if (!telPropre()) {
      err.textContent = "Écris un numéro de téléphone valide.";
      telInput.focus();
      return;
    }
    sha256Hex(val).then(function (h) {
      if (h === HASH) {
        ouvrir();
        return;
      }
      // Sinon, vérification par le serveur.
      return fetch(SERVEUR + "/acces", { method: "POST", credentials: "omit", body: JSON.stringify({
        code: val.trim(), nom: nomPropre(), tel: telPropre(), appareil: appInput.value }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (r) {
          if (!r) return refuser();
          localStorage.setItem(ACCES, r.cle);
          ouvrir();
        });
    }).catch(refuser);
  }

  document.getElementById("gate-btn").addEventListener("click", tryUnlock);
  // L'adresse s'affiche aussi : sur un PC sans logiciel de mail, le lien seul ne ferait rien.
  document.getElementById("gate-oubli").addEventListener("click", function () {
    document.getElementById("gate-contact").hidden = false;
  });
  [pwInput, nomInput, telInput, appInput].forEach(function (champ) {
    champ.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); tryUnlock(); }
    });
  });
})();
