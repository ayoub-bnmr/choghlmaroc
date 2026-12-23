---
title: Le CV qui passe le premier tri
description: La structure d'un CV lu par un recruteur marocain, les erreurs qui font éliminer, et un modèle à recopier pour un premier emploi.
slug: cv
layout: article
date: 2026-12-20
updated: 2026-12-22
priority: 0.8
changefreq: monthly
faq: yes
script: assets/cv-check.js
---
<p class="lead">Un CV ne raconte pas une vie : il répond en dix secondes à trois questions. Quel poste ? Quelles compétences pour ce poste ? Où vous joindre ? Tout le reste est secondaire, et tout ce qui gêne ces trois réponses fait éliminer. Voici la structure qui passe le premier tri au Maroc, les erreurs qui coûtent, et ce qui change quand le CV est lu par un logiciel avant un humain.</p>

<style>
.cvc{border:1px solid #d8cfc2;border-radius:10px;padding:14px 16px;margin:22px 0;background:#fbf8f3}
.cvc h2{margin-top:0}
.cvc ul{list-style:none;padding:0;margin:10px 0}
.cvc li{padding:6px 0;border-bottom:1px solid #ece4d8}
.cvc label{display:flex;gap:9px;align-items:flex-start;cursor:pointer}
.cvc input{margin-top:3px}
.cvc .cvc-track{height:8px;background:#e7dfd3;border-radius:4px;overflow:hidden;margin:6px 0 12px}
.cvc .cvc-track span{display:block;height:100%;width:0;background:#20613a;transition:width .2s}
.cvc .cvc-score{font-size:1.05em;margin:8px 0 4px}
.cvc .cvc-verdict{margin:0 0 8px}
.cvc .cvc-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}
.cvc button{padding:7px 14px;border:1px solid #c9c0b3;border-radius:6px;background:#fff;font:inherit;cursor:pointer}
.cvc .cvc-note{font-size:.86em;color:#6b6257;margin-top:8px}
@media print{.cvc .cvc-btns{display:none}}
</style>
<div class="cvc" id="cvc">
<h2>Vérifiez votre CV en deux minutes</h2>
<p>Les douze points qu'un recruteur marocain vérifie en premier sur un CV de premier emploi. Cochez ce qui est déjà vrai : le score et ce qui manque s'affichent en dessous.</p>
<div class="cvc-track"><span id="cvc-bar"></span></div>
<ul>
<li><label><input type="checkbox" id="cvc-photo"> Une photo professionnelle, fond neutre, tenue correcte</label></li>
<li><label><input type="checkbox" id="cvc-page"> Le CV tient sur une seule page</label></li>
<li><label><input type="checkbox" id="cvc-phone"> Numéro de téléphone au format +212, joignable et avec WhatsApp</label></li>
<li><label><input type="checkbox" id="cvc-email"> Adresse email professionnelle (prenom.nom@…), pas de surnom</label></li>
<li><label><input type="checkbox" id="cvc-titre"> Un titre en haut qui dit le poste visé, pas « CV »</label></li>
<li><label><input type="checkbox" id="cvc-formation"> La formation en premier, avec l'établissement et l'année</label></li>
<li><label><input type="checkbox" id="cvc-stages"> Stages, projets ou activités, avec des dates et un résultat concret</label></li>
<li><label><input type="checkbox" id="cvc-skills"> Compétences techniques listées, avec un niveau honnête</label></li>
<li><label><input type="checkbox" id="cvc-langues"> Langues avec le niveau réel (parlé et écrit)</label></li>
<li><label><input type="checkbox" id="cvc-ats"> Pas de colonnes, d'icônes ou de graphiques qui cassent la lecture automatique</label></li>
<li><label><input type="checkbox" id="cvc-pdf"> Envoyé en PDF, nommé prenom-nom-cv.pdf</label></li>
<li><label><input type="checkbox" id="cvc-ortho"> Relu : aucune faute d'orthographe ni de ponctuation</label></li>
</ul>
<div id="cvc-out" aria-live="polite"></div>
<div class="cvc-btns">
<button type="button" id="cvc-reset">Tout décocher</button>
<button type="button" id="cvc-print">Imprimer la liste</button>
</div>
<p class="cvc-note">Les cases restent dans votre navigateur ; rien n'est envoyé. Aucun score ne remplace la relecture d'un proche.</p>
</div>


<h2>La structure, dans l'ordre</h2>
<ol>
<li><strong>En-tête :</strong> nom, ville, téléphone, email professionnel. Pas d'adresse complète, pas de numéro de carte nationale.</li>
<li><strong>Titre du CV :</strong> le poste visé, écrit comme dans l'annonce. C'est la première chose lue, et c'est ce qui décide si la suite est lue.</li>
<li><strong>Accroche de trois lignes :</strong> ce que vous savez faire, pour quel type d'entreprise, avec quel résultat.</li>
<li><strong>Expériences :</strong> de la plus récente à la plus ancienne. Pour chacune : entreprise, poste, dates, puis deux ou trois lignes de résultats, pas de missions.</li>
<li><strong>Formation :</strong> diplôme, établissement, année. Mentionnez l'équivalence si le diplôme est étranger.</li>
<li><strong>Compétences :</strong> outils, langues avec un niveau honnête, et ce que vous savez réellement faire.</li>
</ol>
<p>Une page suffit jusqu'à cinq ans d'expérience. Deux pages sont acceptées au-delà, à condition que la deuxième contienne quelque chose d'utile.</p>

<h2>Résultat, pas mission</h2>
<p>« Gestion de la caisse » est une mission. « Gestion d'une caisse de 40 clients par jour, écart de caisse ramené à zéro sur six mois » est un résultat. Le recruteur ne peut pas vérifier vos missions, mais il peut comprendre un résultat. Écrivez des résultats, même petits, même modestes. Un chiffre honnête vaut mieux qu'une formule vague.</p>
<p>Si vous n'avez pas de chiffres, décrivez le périmètre : combien de personnes, quelle surface, quel volume, quelle fréquence. Le périmètre est vérifiable et il dit quelque chose.</p>

<h2>Le tri automatique : ce que ça change</h2>
<p>Beaucoup d'entreprises marocaines passent les candidatures par un logiciel avant lecture humaine. Ce logiciel ne comprend pas la mise en page : il lit du texte. Trois conséquences pratiques :</p>
<ul>
<li>Évitez les tableaux, les colonnes et les zones de texte. Un CV en une seule colonne se lit mieux par un logiciel et par un humain pressé.</li>
<li>Reprenez les mots de l'annonce : si elle dit « recouvrement », n'écrivez pas seulement « relance clients ».</li>
<li>Envoyez un PDF, sauf si l'annonce demande un autre format. Un PDF garde la mise en page ; un fichier image ne se lit pas.</li>
</ul>
<p>Et méfiez-vous des modèles très graphiques : ils sont beaux à l'écran et illisibles pour un logiciel.</p>

<h2>Les erreurs qui éliminent</h2>
<ul>
<li>Une faute dans le titre ou dans l'email. C'est la première chose vue.</li>
<li>Un email du type surnom@ : prenez prénom.nom.</li>
<li>Des dates qui ne se suivent pas, sans explication. Un trou se justifie en une ligne, il ne se cache pas.</li>
<li>Des langues surestimées. Un entretien en français révélera le niveau en trois minutes.</li>
<li>Un CV identique envoyé partout. Le titre doit changer à chaque annonce, au minimum.</li>
<li>Une photo de mauvaise qualité ou ancienne. Si vous mettez une photo, qu'elle soit récente et sobre.</li>
</ul>

<h2>Ce qui est attendu au Maroc</h2>
<p>La photo reste courante, même si elle n'est pas obligatoire. L'état civil (situation familiale, âge) apparaît souvent ; il n'est pas obligatoire non plus, et vous pouvez l'omettre. Ce qui est attendu, en revanche : la ville, le niveau de langues, et la disponibilité. Ce sont les trois informations que le recruteur cherche et qui manquent le plus souvent.</p>

<h2>Le CV d'un premier emploi</h2>
<p>Sans expérience, l'ordre change : formation, projets, stages, compétences, expériences associatives. Un projet personnel terminé compte plus qu'un stage où vous n'avez rien fait. Et si vous avez travaillé pendant vos études, écrivez-le : c'est de l'expérience, même si elle n'est pas dans votre domaine.</p>

<h2>Questions fréquentes</h2>
<h3>Faut-il mettre une photo ?</h3>
<p>Ce n'est pas obligatoire. Si vous en mettez une, qu'elle soit récente, sobre et de bonne qualité. Une mauvaise photo coûte plus qu'une absence de photo.</p>
<h3>Combien de pages ?</h3>
<p>Une page jusqu'à cinq ans d'expérience. Deux pages au-delà, si la deuxième est utile.</p>
<h3>Faut-il écrire « CV » en haut ?</h3>
<p>Non. Votre nom et le poste visé suffisent.</p>
<h3>Comment expliquer un trou dans le CV ?</h3>
<p>En une ligne, honnêtement : formation, projet personnel, raison familiale. Un trou expliqué ne fait plus question.</p>

<h2>Ce que cette page ne donne pas</h2>
<p>Aucune statistique sur le temps de lecture d'un CV ni sur le taux de passage d'un tri automatique : ces chiffres circulent beaucoup mais ne reposent sur aucune étude marocaine publiée et vérifiable. Ce qui est écrit ici est vérifiable par vous-même : structure, résultats, mots de l'annonce, format lisible.</p>
