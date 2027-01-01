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
    s.src = DOSSIER + "compteur.js?v=5";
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
    '<h2 id="gate-titre">Accès protégé</h2>' +
    '<p class="gate-acces">Ce site est réservé aux personnes ayant acheté l’accès.</p>' +
    '<p id="gate-aide" hidden>Laisse ton nom et ton mail ou ton numéro : on te renverra le mot de passe.</p>' +
    '<div class="gate-acces"><label for="gate-pw">Mot de passe</label><input type="password" id="gate-pw" autocomplete="off"></div>' +
    '<label for="gate-nom">Ton nom</label><input type="text" id="gate-nom" maxlength="40" placeholder="Ex. : Léa M." autocomplete="off">' +
    '<label for="gate-tel">Ton mail ou ton numéro</label><input type="text" id="gate-tel" maxlength="100" placeholder="06 12 34 56 78" autocapitalize="off" spellcheck="false" autocomplete="off">' +
    '<div class="gate-acces"><label for="gate-app">Ton appareil</label><select id="gate-app">' +
    APPAREILS.map(function (a) { return "<option>" + a + "</option>"; }).join("") + "</select></div>" +
    '<button id="gate-btn" type="button">Entrer</button>' +
    '<p id="gate-err" class="gate-err" role="alert"></p>' +
    '<button id="gate-oubli" class="gate-lien" type="button">Mot de passe oublié ?</button>' +
    '<p class="gate-note">Ces infos servent seulement à savoir qui utilise le site et à pouvoir te contacter.</p>' +
    "</div>";
  document.body.appendChild(overlay);
  var style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = DOSSIER + "gate.css?v=3";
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

  // Mail, ou numéro : « 06.12.34.56.78 » et « +33 6 12… » → 0612345678 ; numéro étranger → +…
  function telPropre() {
    var m = telInput.value.trim().toLowerCase();
    if (/^[^\s@<>"]{1,60}@[^\s@<>"]+\.[a-z]{2,}$/.test(m)) return m;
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

  function infosValides() {
    if (!/\p{L}.*\p{L}/u.test(nomPropre())) {
      err.textContent = "Écris ton nom.";
      nomInput.focus();
      return false;
    }
    if (!telPropre()) {
      err.textContent = "Écris un mail ou un numéro valide.";
      telInput.focus();
      return false;
    }
    return true;
  }

  function tryUnlock() {
    var val = pwInput.value;
    err.textContent = "";
    if (!val) { pwInput.focus(); return; }
    if (!infosValides()) return;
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

  document.getElementById("gate-btn").addEventListener("click", valider);
  // « Mot de passe oublié ? » : la même boîte sert à laisser une demande, sans quitter le site.
  var oubli = false;
  function basculer(oui) {
    oubli = oui;
    overlay.querySelectorAll(".gate-acces").forEach(function (e) { e.hidden = oui; });
    document.getElementById("gate-titre").textContent = oui ? "Mot de passe oublié" : "Accès protégé";
    document.getElementById("gate-aide").hidden = !oui;
    document.getElementById("gate-btn").textContent = oui ? "Envoyer ma demande" : "Entrer";
    document.getElementById("gate-oubli").textContent = oui ? "Retour" : "Mot de passe oublié ?";
    err.textContent = "";
    (oui ? nomInput : pwInput).focus();
  }
  document.getElementById("gate-oubli").addEventListener("click", function () { basculer(!oubli); });

  function demander() {
    err.textContent = "";
    if (!infosValides()) return;
    var bouton = document.getElementById("gate-btn");
    bouton.disabled = true;
    fetch(SERVEUR + "/oubli", { method: "POST", credentials: "omit", body: JSON.stringify({ nom: nomPropre(), tel: telPropre() }) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        basculer(false);
        err.className = "gate-err gate-ok";
        err.textContent = "Demande envoyée, tu auras une réponse bientôt.";
      })
      .catch(function () { err.textContent = "L’envoi n’a pas marché, réessaie plus tard."; })
      .then(function () { bouton.disabled = false; });
  }
  function valider() {
    err.className = "gate-err";
    if (oubli) demander(); else tryUnlock();
  }

  [pwInput, nomInput, telInput, appInput].forEach(function (champ) {
    champ.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); valider(); }
    });
  });
})();
