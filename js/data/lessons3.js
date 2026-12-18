/* Enrichissement des leçons : méthode pas à pas, pièges supplémentaires, mini-tableaux */
(function () {
var T = window.TOEIC;
function add(id, html) { var l = T.lessons.find(function (x) { return x.id === id; }); if (l) l.h += html; }

add('wf', `
<h3>Méthode en 3 secondes</h3>
<ol><li>Les 4 options ont la même racine ? C'est une question de <b>nature du mot</b>.</li><li>Regarde le mot <b>juste avant</b> et <b>juste après</b> le blanc.</li><li>Applique le tableau ci-dessus, sans lire toute la phrase.</li></ol>
<h3>Pièges supplémentaires</h3>
<ul><li><b>Nom de personne ou nom abstrait</b> : <i>consultant / consultation, attendee / attendance, supervisor / supervision, participant / participation</i>. Vérifie le sens et l'article (<i>a</i> exige un dénombrable).</li>
<li><b>Deux adjectifs possibles</b> : <i>considerable</i> (important) vs <i>considerate</i> (attentionné) ; <i>economic</i> (de l'économie) vs <i>economical</i> (qui économise) ; <i>successive</i> (consécutif) vs <i>successful</i> (réussi) ; <i>sensitive</i> (sensible) vs <i>sensible</i> (raisonnable).</li>
<li><b>Adverbe en fin de proposition</b> : <i>The team completed the task <b>efficiently</b>.</i></li>
<li><b>Adverbe devant un adjectif ou un participe</b> : <i>a <b>highly</b> competitive market</i>, <i><b>newly</b> renovated</i>.</li></ul>
<p class="ex"><b>Exemple résolu</b> : <i>The company has seen a ___ increase in sales.</i> → après « a » et avant le nom « increase » : <b>adjectif</b> → <i>significant</i> (pas <i>significantly</i>, ni <i>significance</i>).</p>`);

add('tense', `
<h3>Méthode</h3>
<ol><li>Cherche un <b>marqueur de temps</b> (date, since, by, next, ago, currently).</li><li>Vérifie la <b>voix</b> (actif ou passif).</li><li>Vérifie l'<b>accord</b> (he has / they have).</li></ol>
<h3>Pièges supplémentaires</h3>
<ul><li><b>Currently / at the moment / now</b> → présent progressif : <i>We are <b>currently reviewing</b> applications.</i></li>
<li><b>Recently / lately</b> → present perfect le plus souvent.</li>
<li><b>Over the past / in the last + durée</b> → present perfect : <i>Prices <b>have risen</b> over the past year.</i></li>
<li><b>Verbes d'état</b> (know, own, belong, consist, contain) : pas de forme en -ing.</li>
<li>En Part 6, la <b>date du document</b> sert de repère : un e-mail du 2 mai qui parle du 10 mai → futur.</li></ul>`);

add('voice', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Verbes à deux objets</b> : <i>The staff <b>were given</b> new badges</i> : un objet (badges) suit, mais c'est quand même un passif, car les employés reçoivent.</li>
<li><b>Be + adjectif en -ed figé</b> : <i>be located in, be scheduled for, be required to, be expected to, be pleased with, be involved in</i>.</li>
<li><b>Passif progressif</b> : <i>The road <b>is being repaired</b></i> (en ce moment).</li>
<li><b>Passif + modal</b> : <i>must / should / will / can <b>be</b> + participe passé</i>.</li></ul>
<p class="ex"><b>Exemple résolu</b> : <i>The results ___ at next week's meeting.</i> → « next week » = futur ; les résultats sont annoncés → <b>will be announced</b>.</p>`);

add('agree', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Sujet très long</b> : <i>The <b>increase</b> in the prices of raw materials <b>has</b> affected…</i> Barre tout ce qui suit la préposition.</li>
<li><b>Relative</b> : le verbe de la relative s'accorde avec l'antécédent : <i>one of the <b>employees</b> who <b>are</b>…</i> (formel).</li>
<li><b>Gérondif sujet</b> → singulier : <i><b>Reviewing</b> the contracts <b>takes</b> time.</i></li>
<li><b>Sommes, durées, distances</b> → singulier : <i>Ten thousand dollars <b>is</b> enough.</i></li></ul>`);

add('prep', `
<h3>Prépositions de lieu et de mouvement</h3>
<table><tr><th>Préposition</th><th>Exemple</th></tr>
<tr><td>across from / opposite</td><td>en face de : across from the bank</td></tr>
<tr><td>next to / beside</td><td>à côté de</td></tr>
<tr><td>throughout</td><td>partout dans : throughout the building</td></tr>
<tr><td>along</td><td>le long de : along the river</td></tr>
<tr><td>through</td><td>à travers / par : through the main entrance</td></tr>
<tr><td>toward(s)</td><td>vers</td></tr></table>
<h3>Plus d'expressions figées</h3>
<p>in advance, on time (à l'heure), in time (à temps), on schedule, ahead of schedule, behind schedule, at no cost, free of charge, on display, out of order, under construction, under warranty, by mistake, in person, on request, upon arrival, in the meantime.</p>`);

add('conj', `
<h3>Méthode</h3>
<ol><li>Souligne ce qui suit le blanc jusqu'à la virgule.</li><li>Y a-t-il un <b>verbe conjugué</b> ? Oui → conjonction. Non → préposition.</li><li>Choisis ensuite selon le <b>sens</b> (cause, concession, condition, temps).</li></ol>
<h3>Pièges supplémentaires</h3>
<ul><li><b>So that</b> (pour que, but) ≠ <b>so</b> (donc, conséquence).</li>
<li><b>As long as / provided that / on condition that</b> = à condition que.</li>
<li><b>Now that</b> = maintenant que ; <b>once</b> = une fois que ; <b>whereas</b> = alors que (contraste).</li>
<li><b>Before / after / since / until</b> peuvent être prépositions ou conjonctions : regarde la suite.</li></ul>`);

add('rel', `
<h3>Méthode</h3>
<ol><li>Antécédent : personne, chose, lieu, temps ?</li><li>Qu'est-ce qui suit le blanc : un verbe (→ sujet : who/which/that), un sujet + verbe (→ complément : whom/which/that), un nom (→ whose) ?</li><li>Virgule ou préposition devant ? → pas de <i>that</i>.</li></ol>
<p class="ex"><b>Exemple résolu</b> : <i>The supplier ___ prices are lowest will win the contract.</i> → un nom (prices) suit et appartient au fournisseur → <b>whose</b>.</p>`);

add('pron', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Each other</b> (l'un l'autre, réciproque) ≠ <b>themselves</b> (eux-mêmes).</li>
<li><b>One / ones</b> remplacent un nom déjà cité : <i>the blue folder and the red <b>one</b></i>.</li>
<li><b>Those</b> + of = ceux de : <i>Our prices are lower than <b>those</b> of our competitors.</i></li>
<li><b>Anyone / someone / no one</b> → verbe au singulier.</li></ul>`);

add('comp', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Irréguliers</b> : good → better → best ; bad → worse → worst ; far → further → furthest ; little → less → least.</li>
<li><b>Twice / three times as … as</b> : <i>twice as large as</i>.</li>
<li><b>The same as</b>, <b>different from</b>, <b>similar to</b>, <b>superior / inferior to</b> (pas « than »).</li>
<li><b>Prefer A to B</b> ; <b>would rather A than B</b>.</li></ul>`);

add('inf', `
<h3>Verbes à double construction (sens différent)</h3>
<table><tr><th>Verbe</th><th>+ to</th><th>+ -ing</th></tr>
<tr><td>remember</td><td>penser à (faire)</td><td>se souvenir d'avoir fait</td></tr>
<tr><td>stop</td><td>s'arrêter pour</td><td>arrêter de</td></tr>
<tr><td>try</td><td>essayer de</td><td>tester en faisant</td></tr>
<tr><td>regret</td><td>regretter de devoir (annoncer)</td><td>regretter d'avoir fait</td></tr></table>
<p>Adjectifs + to : <i>able, eager, likely, willing, reluctant, pleased, ready</i>. Noms + to : <i>ability, decision, plan, effort, attempt, opportunity</i>.</p>`);

add('subj', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Unless</b> = if … not : <i>Unless you register, you cannot attend.</i></li>
<li><b>Otherwise</b> = sinon (adverbe, après point-virgule ou point).</li>
<li><b>I wish / If only</b> + prétérit (présent irréel) ou + had + pp (passé).</li>
<li><b>It is time</b> + sujet + prétérit : <i>It is time we <b>updated</b> the website.</i></li></ul>`);

add('quant', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Each of / one of / neither of + the + pluriel</b> → verbe singulier.</li>
<li><b>A great deal of / a large amount of</b> + indénombrable ; <b>a large number of</b> + pluriel.</li>
<li><b>No</b> + nom (no staff, no time) ; <b>none of the</b> + nom ; <b>not any</b>.</li>
<li><b>Both / either / neither</b> : uniquement pour <b>deux</b> éléments.</li></ul>`);

add('coll', `
<h3>Autres collocations fréquentes</h3>
<ul><li><b>Noms + prépositions</b> : demand <b>for</b>, increase <b>in</b>, access <b>to</b>, solution <b>to</b>, reason <b>for</b>, interest <b>in</b>, advantage <b>of</b>, effect <b>on</b>, request <b>for</b>, experience <b>in</b>.</li>
<li><b>Adjectifs + prépositions</b> : aware <b>of</b>, capable <b>of</b>, similar <b>to</b>, satisfied <b>with</b>, interested <b>in</b>, concerned <b>about</b>, qualified <b>for</b>, accessible <b>to</b>.</li>
<li><b>Verbes + noms</b> : <i>exceed expectations, address concerns, pose a risk, issue a refund, grant permission, run a business, raise awareness, reach a consensus</i>.</li></ul>
<h3>Méthode pour les questions de sens</h3>
<ol><li>Lis toute la phrase et devine le mot avant de regarder les options.</li><li>Élimine les options qui ne vont pas avec la <b>préposition</b> ou l'<b>objet</b> présents.</li><li>Choisis le mot le plus précis dans le contexte professionnel.</li></ol>`);

add('conn', `
<h3>Pièges supplémentaires</h3>
<ul><li><b>Ponctuation</b> : <i>however, therefore, moreover</i> suivent un point ou un point-virgule et sont suivis d'une virgule.</li>
<li><b>In fact / indeed</b> renforcent la phrase précédente ; <b>in contrast</b> l'oppose.</li>
<li><b>As a result</b> ≠ <b>as a result of</b> (+ nom).</li>
<li><b>Even so</b> = malgré cela ; <b>that said</b> = cela dit.</li></ul>`);

add('ins', `
<h3>Méthode en 4 étapes</h3>
<ol><li>Lis la phrase à insérer et souligne ses <b>mots de reprise</b> (this, these, it, they, also, however, such).</li><li>Cherche dans le texte le nom auquel ils renvoient.</li><li>Insère la phrase juste après, puis relis la phrase suivante.</li><li>En Part 6, élimine les phrases <b>vraies en général</b> mais sans lien avec le paragraphe.</li></ol>`);

add('p7main', `
<h3>Pièges supplémentaires</h3>
<ul><li>Une option qui reprend un <b>détail vrai</b> mais secondaire n'est pas l'objectif.</li>
<li>Dans une réponse à une réclamation, le but est souvent de <b>répondre à un problème</b>, pas de « vendre un produit ».</li>
<li>Questions sur un paragraphe précis (« What is the purpose of the second paragraph? ») : lis seulement ce paragraphe.</li></ul>`);

add('p7detail', `
<h3>Paraphrases fréquentes</h3>
<table><tr><th>Texte</th><th>Option</th></tr>
<tr><td>complimentary</td><td>free of charge</td></tr><tr><td>purchase</td><td>buy</td></tr>
<tr><td>relocate</td><td>move</td></tr><tr><td>postpone</td><td>delay / reschedule</td></tr>
<tr><td>staff</td><td>employees / personnel</td></tr><tr><td>defective</td><td>faulty / not working</td></tr>
<tr><td>reimburse</td><td>pay back</td></tr><tr><td>at your earliest convenience</td><td>as soon as possible</td></tr></table>`);

add('p7infer', `
<h3>Exemple résolu</h3>
<p class="ex">Texte : « <i>Please bring your laptop, as the training room computers are being replaced.</i> » Question : <i>What is suggested about the training room?</i> → bonne réponse : <b>Its equipment is being upgraded</b>. Mauvaise : <i>It will be closed</i> (non prouvé).</p>`);

add('p7multi', `
<h3>Combinaisons fréquentes</h3>
<ul><li>Tarifs (document 1) + besoins du client (document 2) → quelle offre ?</li>
<li>Programme (document 1) + changement (document 2) → nouveau lieu ou nouvelle heure ?</li>
<li>Bon de commande + réclamation → combien d'articles manquent ?</li>
<li>Offre d'emploi + candidature → le candidat remplit-il une condition ?</li></ul>
<p class="trap">⚠️ Quand une information est <b>modifiée</b> dans un document ultérieur (avis, e-mail de mise à jour), c'est la version modifiée qui compte.</p>`);
})();
