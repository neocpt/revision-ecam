/* Fiche partiel : formules calculées à l'ouverture du corrigé, cases « Fait », filtre par priorité. */
(function () {
  "use strict";
  var CLE = document.body.dataset.cle || "revecam_partiel_phys2027", fait = {};
  try { fait = JSON.parse(localStorage.getItem(CLE) || "{}"); } catch (e) {}
  var exos = Array.prototype.slice.call(document.querySelectorAll(".pf"));
  function compte() {
    var p1 = exos.filter(function (x) { return x.dataset.p === "1"; });
    var ok = function (x) { return fait[x.dataset.k]; };
    document.getElementById("pf-n").textContent = "Priorité 1 : " + p1.filter(ok).length + " sur " + p1.length + ". Total : " + exos.filter(ok).length + " sur " + exos.length;
  }
  exos.forEach(function (x) {
    var c = x.querySelector(".pf-fait input");
    c.checked = !!fait[x.dataset.k]; x.classList.toggle("fait", c.checked);
    c.addEventListener("change", function () {
      if (c.checked) fait[x.dataset.k] = 1; else delete fait[x.dataset.k];
      x.classList.toggle("fait", c.checked);
      try { localStorage.setItem(CLE, JSON.stringify(fait)); } catch (e) {}
      compte();
    });
  });
  compte();
  function formules(d) {
    var b = d.querySelector(".mathjax_ignore");
    if (!b) return;
    if (!window.MathJax || !MathJax.typesetPromise) { setTimeout(function () { formules(d); }, 200); return; }
    b.classList.remove("mathjax_ignore");
    MathJax.startup.promise = MathJax.startup.promise.then(function () { return MathJax.typesetPromise([b]); });
  }
  document.querySelectorAll(".pf-corr").forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) formules(d); });
  });
  document.querySelectorAll(".pf-tout button").forEach(function (b) {
    b.addEventListener("click", function () {
      b.closest("section").querySelectorAll(".pf-mem").forEach(function (d) { d.open = b.dataset.o === "1"; });
    });
  });
  var boutons = document.querySelectorAll(".pf-barre button");
  boutons.forEach(function (b) {
    b.addEventListener("click", function () {
      boutons.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      exos.forEach(function (x) { x.hidden = x.dataset.p > b.dataset.f; });
    });
  });
})();
