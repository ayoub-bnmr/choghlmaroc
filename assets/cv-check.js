/* Choghl: first-job CV check. Client side only, nothing leaves the page.
   The list follows what a Moroccan recruiter checks first, as set out on the CV page. */
(function () {
  "use strict";
  var box = document.getElementById("cvc");
  if (!box) { return; }

  var items = [
    ["photo", "Une photo professionnelle, fond neutre, tenue correcte"],
    ["page", "Le CV tient sur une seule page"],
    ["phone", "Numéro de téléphone au format +212, joignable et avec WhatsApp"],
    ["email", "Adresse email professionnelle (prenom.nom@…), pas de surnom"],
    ["titre", "Un titre en haut qui dit le poste visé, pas « CV »"],
    ["formation", "La formation en premier, avec l'établissement et l'année"],
    ["stages", "Stages, projets ou activités, avec des dates et un résultat concret"],
    ["skills", "Compétences techniques listées, avec un niveau honnête"],
    ["langues", "Langues avec le niveau réel (parlé et écrit)"],
    ["ats", "Pas de colonnes, d'icônes ou de graphiques qui cassent la lecture automatique"],
    ["pdf", "Envoyé en PDF, nommé prenom-nom-cv.pdf"],
    ["ortho", "Relu : aucune faute d'orthographe ni de ponctuation"]
  ];

  var out = document.getElementById("cvc-out");
  var bar = document.getElementById("cvc-bar");
  var reset = document.getElementById("cvc-reset");
  var print = document.getElementById("cvc-print");
  var KEY = "choghl-cvcheck-v1";

  function boxes() { return box.querySelectorAll("input[type=checkbox]"); }

  function calc() {
    var all = boxes(), done = 0, missing = [], i;
    for (i = 0; i < all.length; i++) {
      if (all[i].checked) { done++; }
      else { missing.push(items[i][1]); }
    }
    var total = all.length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    var verdict;
    if (done === total) { verdict = "Prêt à envoyer. Relisez une dernière fois avant d'envoyer."; }
    else if (pct >= 75) { verdict = "Bon CV. Corrigez ce qui reste avant d'envoyer."; }
    else if (pct >= 50) { verdict = "La base est là, mais le premier tri se joue sur ce qui manque."; }
    else { verdict = "À retravailler avant d'envoyer : ce sont les points qui font éliminer."; }

    var html = "<p class=\"cvc-score\"><strong>" + done + " / " + total + "</strong> points (" + pct + " %)</p>";
    html += "<p class=\"cvc-verdict\">" + verdict + "</p>";
    if (missing.length) {
      html += "<p>Ce qui manque :</p><ul>";
      for (i = 0; i < missing.length; i++) { html += "<li>" + missing[i] + "</li>"; }
      html += "</ul>";
    }
    out.innerHTML = html;
    if (bar) { bar.style.width = pct + "%"; }
    save();
  }

  function save() {
    try {
      var o = {}, all = boxes(), i;
      for (i = 0; i < all.length; i++) { o[items[i][0]] = all[i].checked; }
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) { return; }
      var o = JSON.parse(raw), all = boxes(), i;
      for (i = 0; i < all.length; i++) {
        if (o[items[i][0]]) { all[i].checked = true; }
      }
    } catch (e) {}
  }

  var all = boxes(), i;
  for (i = 0; i < all.length; i++) { all[i].addEventListener("change", calc); }

  if (reset) {
    reset.addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      var a = boxes(), j;
      for (j = 0; j < a.length; j++) { a[j].checked = false; }
      calc();
    });
  }
  if (print) { print.addEventListener("click", function () { window.print(); }); }

  load();
  calc();
})();
