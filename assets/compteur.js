/* Compteur de visites anonyme, sans cookie. Envoie seulement : un numéro tiré au hasard
   (gardé dans ce navigateur), la page ouverte et son titre. Lancé par gate.js après le mot de passe.
   Pour ne plus être compté sur un appareil : ouvrir le site avec ?compteur=non (?compteur=oui pour revenir). */
(function () {
  "use strict";
  var SERVEUR = "https://compteur-revision.coupatneo.workers.dev/visite";
  var CLE = "revecam_appareil_v1";
  var RACINE = "/revision-ecam/";

  function envoyer() {
    try {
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
      fetch(SERVEUR, {
        method: "POST", mode: "no-cors", credentials: "omit", keepalive: true,
        body: JSON.stringify({ id: id, page: page.slice(0, 300), titre: document.title.slice(0, 150) })
      }).catch(function () {});
    } catch (e) { /* le compteur ne doit jamais gêner le site */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", envoyer);
  else envoyer();
})();
