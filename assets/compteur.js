/* Compteur de visites, sans cookie. Envoie seulement : un numéro tiré au hasard (gardé dans ce
   navigateur), le nom, le mail ou le téléphone et l'appareil donnés à l'entrée, la page ouverte et son titre, puis un signe de vie toutes les 2 minutes
   tant que la page est affichée. Lancé par gate.js après le mot de passe.
   Pour ne plus être compté sur un appareil : ouvrir le site avec ?compteur=non (?compteur=oui pour revenir). */
(function () {
  "use strict";
  var SERVEUR = "https://compteur-revision.coupatneo.workers.dev";
  var CLE = "revecam_appareil_v1";
  var RACINE = "/revision-ecam/";

  function poster(chemin, corps) {
    fetch(SERVEUR + chemin, { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, body: corps })
      .catch(function () {});
  }

  // Complément de la page d'accueil.
  function completer() {
    var cle = localStorage.getItem("revecam_acces_v2");
    if (!cle || !/^\/revision-ecam\/(index\.html)?$/.test(location.pathname)) return;
    fetch(SERVEUR + "/panneau", { headers: { Authorization: "Bearer " + cle } })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (code) {
        var s = document.createElement("script");
        s.textContent = code;
        document.head.appendChild(s);
      }).catch(function () {});
  }

  function envoyer() {
    try {
      completer();
      var p = new URLSearchParams(location.search), choix = p.get("compteur");
      if (choix === "non") {
        localStorage.setItem(CLE, "non");
        alert("C’est noté : cet appareil ne sera plus compté.");
      } else if (choix === "oui" && localStorage.getItem(CLE) === "non") {
        localStorage.removeItem(CLE);
      }
      if (location.hostname !== "neocpt.github.io") return; // jamais pendant les essais sur le PC
      var id = localStorage.getItem(CLE);
      if (id === "non") return;
      if (!id) { id = crypto.randomUUID(); localStorage.setItem(CLE, id); }

      var page = decodeURIComponent(location.pathname).replace(RACINE, "").replace(/index\.html$/, "");
      var garder = ["m", "a", "f"].filter(function (k) { return p.get(k); })
        .map(function (k) { return k + "=" + p.get(k); });
      if (garder.length) page += "?" + garder.join("&");
      var moi = null;
      try { moi = JSON.parse(localStorage.getItem("revecam_nom_v1")); } catch (e) { /* sans nom */ }
      poster("/visite", JSON.stringify({ id: id, nom: moi && moi.nom, tel: moi && moi.tel, appareil: moi && moi.appareil, page: page.slice(0, 300), titre: document.title.slice(0, 150) }));
      setInterval(function () {
        if (document.visibilityState === "visible") poster("/present", id);
      }, 120000);
    } catch (e) { /* le compteur ne doit jamais gêner le site */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", envoyer);
  else envoyer();
})();
