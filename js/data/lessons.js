/* Leçons de grammaire et de stratégie – rédigées en français */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.lessons.push(
{ id: 'method', g: 'Méthode', t: 'Méthode générale et gestion du temps (75 min)', h: `
<h3>Le déroulé (vérifié)</h3>
<table><tr><th>Partie</th><th>Questions</th><th>Contenu</th></tr>
<tr><td>Part 5</td><td>30</td><td>Phrases incomplètes, 4 choix</td></tr>
<tr><td>Part 6</td><td>16</td><td>4 textes × 4 blancs (mots, groupes de mots ou phrase entière)</td></tr>
<tr><td>Part 7</td><td>54</td><td>29 questions sur documents simples + 25 sur documents multiples (2 doubles, 3 triples)</td></tr></table>
<p class="src">Sources : ETS, <a href="https://www.fr.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf" target="_blank">Examinee Handbook (guide du candidat)</a> ; ETS, <a href="https://www.ets.org/toeic/about/listening-reading.html" target="_blank">TOEIC Listening and Reading Test</a> ; IIBC (organisme officiel au Japon), <a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html" target="_blank">Test Format</a>.</p>
<h3>Budget temps conseillé (conseil de méthode, pas une règle ETS)</h3>
<ul><li><b>Part 5 :</b> 10 min (≈ 20 s par question).</li><li><b>Part 6 :</b> 8 min (≈ 2 min par texte).</li><li><b>Part 7 :</b> 55 min (≈ 1 min par question), en gardant 2 min de marge.</li></ul>
<h3>Pour viser 495</h3>
<ul><li>Il n'y a <b>aucune pénalité pour une mauvaise réponse</b> (guide officiel du candidat ETS) : ne laisse jamais une case vide. Le score est calculé à partir du nombre de bonnes réponses.</li>
<li>ETS ne fixe <b>aucune durée par partie</b> : seulement 75 minutes pour les 100 questions. Le guide conseille d'avancer vite, de ne pas s'attarder sur une question et d'y revenir ensuite.</li>
<li>En Part 5, lis d'abord les 4 options : elles te disent si la question porte sur la grammaire (même racine : <i>decide / decision / decisive / decisively</i>) ou sur le vocabulaire (4 mots différents).</li>
<li>Si une question te bloque plus de 30 s, réponds au plus probable et avance : une question difficile ne rapporte pas plus qu'une facile.</li>
<li>En Part 7, lis la question avant le texte, puis cherche la zone du texte qui y répond. Les mauvaises réponses reprennent souvent <b>des mots exacts du texte</b> ; la bonne réponse est souvent une <b>paraphrase</b>.</li></ul>
<p class="memo">🧠 <b>5-6-7 = 10-8-55</b> : retiens le budget en minutes partie par partie.</p>` },

{ id: 'traps', g: 'Méthode', t: 'Les 12 pièges les plus fréquents', h: `
<ol>
<li><b>Préposition vs conjonction</b> : <i>despite / because of / during</i> + nom ; <i>although / because / while</i> + sujet + verbe.</li>
<li><b>Nature du mot</b> : un adverbe ne peut pas suivre un article (<i>the ___ of</i> → nom).</li>
<li><b>Voix passive</b> : si le sujet subit l'action et qu'il n'y a pas de complément d'objet, c'est le passif.</li>
<li><b>Accord</b> : le verbe s'accorde avec le vrai sujet, pas avec le nom juste avant (<i>The list of items <b>is</b></i>).</li>
<li><b>Subjonctif</b> : <i>recommend / require / suggest that</i> + verbe à la base, sans -s (<i>that he <b>submit</b></i>).</li>
<li><b>Temps</b> : <i>since / for + durée jusqu'à maintenant</i> → present perfect ; <i>by the time + présent</i> → futur antérieur.</li>
<li><b>Pronom réfléchi</b> : <i>by himself</i> = seul ; ne l'utilise pas comme sujet.</li>
<li><b>-ing / -ed</b> : <i>-ed</i> pour la personne qui ressent, <i>-ing</i> pour ce qui provoque (<i>an exciting offer</i>, <i>excited customers</i>).</li>
<li><b>Collocations</b> : <i>make a decision</i>, <i>meet a deadline</i>, <i>place an order</i>, <i>conduct a survey</i>.</li>
<li><b>Faux amis</b> : <i>eventually</i> = finalement, <i>actually</i> = en fait, <i>library</i> = bibliothèque.</li>
<li><b>Part 7 – mots identiques</b> : une option qui recopie le texte mot pour mot est souvent un piège.</li>
<li><b>Part 7 – NOT</b> : la question « What is NOT mentioned » demande d'éliminer les 3 options présentes dans le texte.</li>
</ol>` },

{ id: 'wf', g: 'Grammaire (Parts 5 et 6)', t: 'Nature des mots : nom, adjectif, adverbe, verbe', h: `
<p>C'est le type de question le plus fréquent en Part 5. Les 4 options partagent la même racine ; la <b>place du blanc</b> décide.</p>
<table><tr><th>Position du blanc</th><th>Il faut</th><th>Exemple</th></tr>
<tr><td>après un article / possessif / adjectif</td><td>un <b>nom</b></td><td>the <b>approval</b> of the budget</td></tr>
<tr><td>avant un nom</td><td>un <b>adjectif</b> (ou nom composé)</td><td>a <b>competitive</b> salary</td></tr>
<tr><td>après <i>be, become, seem, remain</i></td><td>un <b>adjectif</b></td><td>The offer remains <b>valid</b>.</td></tr>
<tr><td>avant un verbe, un adjectif, ou en fin de phrase après le complément</td><td>un <b>adverbe</b></td><td>has <b>steadily</b> increased / <b>highly</b> qualified</td></tr>
<tr><td>après le sujet, sans autre verbe</td><td>un <b>verbe conjugué</b></td><td>The firm <b>plans</b> to expand.</td></tr></table>
<h3>Suffixes à reconnaître</h3>
<ul><li>Noms : -tion, -ment, -ness, -ity, -ance/-ence, -al (<i>approval, renewal</i>), -er/-or/-ant (personnes : <i>applicant, supervisor</i>).</li>
<li>Adjectifs : -ive, -able/-ible, -ful, -ous, -al, -ic, -ent/-ant.</li>
<li>Adverbes : -ly (attention : <i>friendly, costly, timely, lively</i> sont des <b>adjectifs</b>).</li></ul>
<p class="trap">⚠️ Piège : personne ou chose ? <i>applicant</i> (candidat) vs <i>application</i> (candidature). Après <i>a</i>, il faut un nom dénombrable singulier : <i>an applicant</i>, mais <i>information</i> ne prend jamais de <i>a</i>.</p>
<p class="memo">🧠 <b>« ANAV »</b> : <b>A</b>rticle → <b>N</b>om ; <b>A</b>dverbe → <b>V</b>erbe/adjectif. Un adverbe « habille » un verbe ou un adjectif, jamais un nom.</p>` },

{ id: 'tense', g: 'Grammaire (Parts 5 et 6)', t: 'Temps verbaux et marqueurs de temps', h: `
<p>Cherche le <b>marqueur de temps</b> dans la phrase : c'est lui qui donne la réponse.</p>
<table><tr><th>Marqueur</th><th>Temps</th><th>Exemple</th></tr>
<tr><td>since, for (jusqu'à maintenant), so far, recently, already, yet</td><td>present perfect</td><td>Sales <b>have risen</b> since May.</td></tr>
<tr><td>yesterday, last year, ago, in 2019</td><td>prétérit</td><td>She <b>joined</b> the firm two years ago.</td></tr>
<tr><td>by the time + présent / by + date future</td><td>futur antérieur (will have + pp)</td><td>By June, we <b>will have completed</b> the move.</td></tr>
<tr><td>by the time + prétérit / before + action passée</td><td>plus-que-parfait</td><td>The train <b>had left</b> by the time we arrived.</td></tr>
<tr><td>next week, tomorrow, upcoming</td><td>futur (will / be going to / présent progressif)</td><td>The CEO <b>will speak</b> tomorrow.</td></tr>
<tr><td>every, usually, regularly</td><td>présent simple</td><td>The store <b>opens</b> at 9.</td></tr></table>
<p class="trap">⚠️ Après <i>when, if, as soon as, once, until, before, after</i> introduisant le futur, on met le <b>présent</b>, jamais <i>will</i> : <i>As soon as the report <b>arrives</b>, I will send it.</i></p>
<p class="memo">🧠 <b>« Quand le futur suit when, will reste à la maison »</b>.</p>` },

{ id: 'voice', g: 'Grammaire (Parts 5 et 6)', t: 'Voix passive ou active', h: `
<p>Pose-toi deux questions : 1) le sujet fait-il l'action ou la subit-il ? 2) y a-t-il un complément d'objet direct après le blanc ?</p>
<ul><li>Complément d'objet présent → <b>actif</b> : <i>The manager <b>approved</b> the budget.</i></li>
<li>Pas de complément, sujet qui subit → <b>passif</b> (be + participe passé) : <i>The budget <b>was approved</b> yesterday.</i></li>
<li>Indices du passif : <i>by + agent</i>, ou un groupe prépositionnel juste après le blanc.</li></ul>
<p class="ex">Exemple : <i>All invoices must ___ by Friday.</i> → <b>be submitted</b> (les factures ne soumettent pas, elles sont soumises).</p>
<p class="trap">⚠️ Les verbes intransitifs (<i>arrive, occur, happen, rise, remain, expire</i>) n'ont <b>jamais</b> de passif : <i>The contract <b>expires</b></i>, jamais <i>is expired</i> au sens « arrive à échéance ».</p>
<p class="memo">🧠 <b>« Pas d'objet ? Passe au passif. »</b></p>` },

{ id: 'agree', g: 'Grammaire (Parts 5 et 6)', t: 'Accord sujet-verbe', h: `
<ul><li>Le verbe s'accorde avec le <b>noyau du sujet</b>, pas avec le nom placé juste avant : <i>The <b>cost</b> of the new machines <b>is</b> high.</i></li>
<li><i>Each, every, either, neither, everyone, the number of</i> → <b>singulier</b>.</li>
<li><i>A number of, both, several, many, few</i> → <b>pluriel</b>.</li>
<li><i>Neither ... nor / either ... or / not only ... but also</i> → accord avec le sujet le <b>plus proche</b> du verbe.</li>
<li>Les noms indénombrables (<i>information, equipment, furniture, advice, luggage, feedback</i>) → singulier.</li></ul>
<p class="memo">🧠 <b>« The number EST, a number SONT »</b> : <i>the number of applicants is</i> / <i>a number of applicants are</i>.</p>` },

{ id: 'prep', g: 'Grammaire (Parts 5 et 6)', t: 'Prépositions (temps, lieu, expressions figées)', h: `
<table><tr><th>Préposition</th><th>Usage</th><th>Exemple</th></tr>
<tr><td>at</td><td>heure précise, adresse</td><td>at 9 a.m., at 12 Main Street</td></tr>
<tr><td>on</td><td>jour, date</td><td>on Monday, on May 3</td></tr>
<tr><td>in</td><td>mois, année, durée future</td><td>in May, in 2025, in two weeks</td></tr>
<tr><td>by</td><td>au plus tard (date limite)</td><td>submit it <b>by</b> Friday</td></tr>
<tr><td>until</td><td>jusqu'à (action continue)</td><td>open <b>until</b> 8 p.m.</td></tr>
<tr><td>within</td><td>dans un délai de / à l'intérieur de</td><td>within 30 days</td></tr>
<tr><td>during / throughout</td><td>pendant (+ nom)</td><td>during the meeting</td></tr>
<tr><td>among / between</td><td>parmi (3+) / entre (2)</td><td>among employees</td></tr></table>
<h3>Expressions figées fréquentes</h3>
<p>responsible <b>for</b>, comply <b>with</b>, in charge <b>of</b>, eligible <b>for</b>, familiar <b>with</b>, in accordance <b>with</b>, on behalf <b>of</b>, prior <b>to</b>, according <b>to</b>, in response <b>to</b>, as of (à compter de), regardless <b>of</b>, subject <b>to</b>, contribute <b>to</b>, depend <b>on</b>.</p>
<p class="memo">🧠 <b>By = Bientôt la limite</b>, <b>Until = Usage continu</b> : « rends-le by Friday », « reste ouvert until Friday ».</p>` },

{ id: 'conj', g: 'Grammaire (Parts 5 et 6)', t: 'Conjonctions ou prépositions ?', h: `
<p>Regarde ce qui suit le blanc : un <b>nom/groupe nominal</b> ou une <b>proposition</b> (sujet + verbe conjugué) ?</p>
<table><tr><th>Sens</th><th>+ sujet + verbe (conjonction)</th><th>+ nom (préposition)</th></tr>
<tr><td>bien que</td><td>although, though, even though</td><td>despite, in spite of</td></tr>
<tr><td>parce que</td><td>because, since, as</td><td>because of, due to, owing to</td></tr>
<tr><td>pendant que</td><td>while</td><td>during</td></tr>
<tr><td>à moins que / sauf</td><td>unless</td><td>except (for), barring</td></tr>
<tr><td>si / au cas où</td><td>if, provided that, in case</td><td>in case of, in the event of</td></tr>
<tr><td>avant/après</td><td>before, after (+ proposition)</td><td>before, after, prior to (+ nom/‑ing)</td></tr></table>
<p class="trap">⚠️ <i>However</i> et <i>therefore</i> sont des <b>adverbes de liaison</b> : ils ne relient pas deux propositions avec une simple virgule. <i>The price rose; however, demand stayed high.</i></p>
<p class="memo">🧠 <b>« Despite déteste les verbes »</b> : despite + nom ; although + phrase complète.</p>` },

{ id: 'rel', g: 'Grammaire (Parts 5 et 6)', t: 'Pronoms relatifs (who, which, whose, whom, that, what)', h: `
<ul><li><b>who</b> : personne sujet → <i>the clerk who handles refunds</i>.</li>
<li><b>whom</b> : personne complément (souvent après une préposition) → <i>the client to whom I wrote</i>.</li>
<li><b>which</b> : chose ; obligatoire après une virgule ou une préposition → <i>the report, which was late,</i>.</li>
<li><b>whose</b> : possession (+ nom) → <i>the company whose profits doubled</i>.</li>
<li><b>that</b> : personne ou chose, jamais après une virgule ni après une préposition.</li>
<li><b>what</b> = « ce que / ce qui » ; il n'a pas d'antécédent → <i>This is what we need.</i></li>
<li><b>where / when</b> : lieu / temps → <i>the office where I work</i>.</li></ul>
<p class="trap">⚠️ Si un nom suit directement le blanc et qu'il « appartient » à l'antécédent, c'est <b>whose</b>.</p>
<p class="memo">🧠 <b>« Whose = dont + nom »</b> ; <b>« virgule ? that s'efface »</b>.</p>` },

{ id: 'pron', g: 'Grammaire (Parts 5 et 6)', t: 'Pronoms : personnels, possessifs, réfléchis', h: `
<table><tr><th>Sujet</th><th>Complément</th><th>Déterminant</th><th>Pronom possessif</th><th>Réfléchi</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>he / she</td><td>him / her</td><td>his / her</td><td>his / hers</td><td>himself / herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>–</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<ul><li>Devant un nom → déterminant (<i>their proposal</i>). Seul, à la place d'un groupe nominal → pronom possessif (<i>the proposal is <b>theirs</b></i>).</li>
<li>Réfléchi : quand sujet et complément sont la même personne (<i>she introduced herself</i>), ou pour insister / « tout seul » (<i>by himself</i>).</li></ul>
<p class="trap">⚠️ <i>its</i> (possessif) ≠ <i>it's</i> (it is). <i>Those who</i> = ceux qui (<i>those who registered</i>).</p>
<p class="memo">🧠 <b>« Devant un nom, my ; tout seul, mine. »</b></p>` },

{ id: 'comp', g: 'Grammaire (Parts 5 et 6)', t: 'Comparatifs et superlatifs', h: `
<ul><li>Adjectif court : <i>cheaper than</i>, <i>the cheapest</i>. Adjectif long : <i>more efficient than</i>, <i>the most efficient</i>.</li>
<li><b>than</b> → comparatif obligatoire. <b>the ... of/in/ever</b> → superlatif.</li>
<li><i>as + adjectif + as</i> → forme simple : <i>as reliable as</i>.</li>
<li>Renforcer un comparatif : <b>much, far, even, significantly, considerably</b> (<i>much faster</i>) ; jamais <i>very faster</i>.</li>
<li><i>the + comparatif ..., the + comparatif</i> : <i>The sooner you apply, the better.</i></li></ul>
<p class="memo">🧠 <b>« Than appelle -er, the appelle -est. »</b></p>` },

{ id: 'inf', g: 'Grammaire (Parts 5 et 6)', t: 'Gérondif (-ing) ou infinitif (to + verbe)', h: `
<ul><li><b>+ -ing</b> : avoid, consider, recommend (sans objet), suggest, finish, postpone, delay, mind, enjoy, include, keep, discontinue.</li>
<li><b>+ to + verbe</b> : decide, plan, hope, agree, aim, refuse, intend, expect, afford, fail, strive, wish.</li>
<li><b>Après une préposition → toujours -ing</b>, y compris <b>to</b> préposition : <i>look forward to <b>meeting</b></i>, <i>be committed to <b>providing</b></i>, <i>be dedicated to</i>, <i>be used to</i>, <i>object to</i>.</li>
<li><i>in order to / so as to</i> + base verbale (but).</li>
<li>verbe + objet + to : <i>ask/allow/encourage/require/remind someone <b>to do</b></i>.</li></ul>
<p class="memo">🧠 <b>« Look forward TO + ING »</b> : si tu peux mettre un nom après <i>to</i> (<i>look forward to the meeting</i>), alors <i>to</i> est une préposition → -ing.</p>` },

{ id: 'subj', g: 'Grammaire (Parts 5 et 6)', t: 'Conditionnels, subjonctif et souhaits', h: `
<table><tr><th>Type</th><th>Structure</th><th>Exemple</th></tr>
<tr><td>Réel</td><td>If + présent, will + base</td><td>If you order today, you <b>will receive</b> 10% off.</td></tr>
<tr><td>Irréel présent</td><td>If + prétérit, would + base</td><td>If we <b>had</b> more staff, we would open on Sundays.</td></tr>
<tr><td>Irréel passé</td><td>If + had + pp, would have + pp</td><td>If she had applied, she <b>would have been</b> hired.</td></tr>
<tr><td>Inversion (soutenu)</td><td>Should / Had / Were + sujet</td><td><b>Should</b> you have questions, call us. = If you should have…</td></tr></table>
<p><b>Subjonctif</b> : après <i>recommend, suggest, require, request, insist, ask, demand</i> + <i>that</i>, et après <i>it is essential / vital / important / necessary that</i>, le verbe reste à la <b>base</b> (sans -s, sans <i>will</i>) : <i>We request that each guest <b>show</b> ID.</i> Au passif : <i>that the form <b>be</b> signed</i>.</p>
<p class="memo">🧠 <b>« Should you… = Si jamais vous… »</b> ; <b>« That + exigence = verbe tout nu »</b>.</p>` },

{ id: 'quant', g: 'Grammaire (Parts 5 et 6)', t: 'Quantifieurs : each, every, much, many, few, little, other…', h: `
<ul><li><b>each / every</b> + nom singulier ; <i>each of the + pluriel</i> (verbe singulier).</li>
<li><b>many / few / a few / several / a number of</b> + dénombrable pluriel ; <b>much / little / a little / an amount of</b> + indénombrable.</li>
<li><i>few / little</i> = peu (négatif) ; <i>a few / a little</i> = quelques / un peu (positif).</li>
<li><b>another</b> + singulier ; <b>other</b> + pluriel ; <b>the other</b> = le dernier restant ; <b>others</b> = pronom.</li>
<li><b>most</b> + nom = la plupart des ; <b>most of the</b> + nom ; <b>almost</b> est un adverbe (<i>almost all</i>).</li>
<li><b>any</b> : question/négation, ou « n'importe quel » ; <b>some</b> : affirmatif.</li></ul>
<p class="memo">🧠 <b>« Many se compte, Much se mesure »</b>.</p>` },

{ id: 'part', g: 'Grammaire (Parts 5 et 6)', t: 'Participes -ing / -ed (adjectifs et propositions réduites)', h: `
<ul><li>Adjectif en <b>-ed</b> : ce que ressent la personne (<i>interested, satisfied, qualified</i>). En <b>-ing</b> : ce qui provoque (<i>interesting, satisfying</i>).</li>
<li>Après un nom, sens actif → -ing ; sens passif → -ed : <i>employees <b>attending</b> the seminar</i> / <i>the documents <b>attached</b></i>.</li>
<li>En début de phrase : <i><b>Founded</b> in 1990, the firm…</i> (la firme a été fondée) ; <i><b>Having reviewed</b> the file, she…</i> (elle a révisé).</li></ul>
<p class="trap">⚠️ Expressions figées : <i>attached / enclosed</i> (ci-joint), <i>the following</i>, <i>remaining</i> (restant), <i>leading</i> (de premier plan), <i>preferred</i> (privilégié), <i>experienced</i> (expérimenté).</p>
<p class="memo">🧠 <b>« -ED = Éprouvé, -ING = INGrédient de l'émotion »</b>.</p>` },

{ id: 'coll', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Vocabulaire : collocations et faux amis', h: `
<p>Quand les 4 options sont des mots différents de même nature, la réponse dépend du <b>sens</b> et des <b>collocations</b> (mots qui vont ensemble).</p>
<h3>Collocations à connaître</h3>
<ul><li><b>make</b> a decision / an effort / a payment / a reservation / arrangements</li>
<li><b>meet</b> a deadline / requirements / demand / expectations</li>
<li><b>place</b> an order ; <b>conduct / carry out</b> a survey, an inspection ; <b>file</b> a complaint / a claim</li>
<li><b>submit</b> a proposal / an application ; <b>raise</b> funds / a concern ; <b>launch</b> a product</li>
<li><b>take</b> effect / place / measures ; <b>pay</b> attention ; <b>reach</b> an agreement</li>
<li><b>highly</b> recommended / qualified ; <b>strictly</b> prohibited ; <b>widely</b> used ; <b>tentatively</b> scheduled</li></ul>
<h3>Faux amis</h3>
<table><tr><th>Anglais</th><th>Vrai sens</th><th>Ne veut pas dire</th></tr>
<tr><td>eventually</td><td>finalement</td><td>éventuellement (= possibly)</td></tr>
<tr><td>actually</td><td>en fait</td><td>actuellement (= currently)</td></tr>
<tr><td>to attend</td><td>assister à</td><td>attendre (= to wait)</td></tr>
<tr><td>to assist</td><td>aider</td><td>assister à</td></tr>
<tr><td>library</td><td>bibliothèque</td><td>librairie (= bookstore)</td></tr>
<tr><td>to resume</td><td>reprendre</td><td>résumer (= to summarize)</td></tr>
<tr><td>sensible</td><td>raisonnable</td><td>sensible (= sensitive)</td></tr>
<tr><td>a charge</td><td>des frais</td><td>une charge lourde</td></tr></table>
<p class="memo">🧠 Lis toute la phrase avant de choisir : en Part 5 « vocabulaire », un seul mot rend la phrase logique ET respecte la collocation.</p>` },

{ id: 'adv', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Adverbes pièges (already, still, yet, hardly, nearly…)', h: `
<ul><li><b>already</b> (déjà, affirmatif) / <b>yet</b> (négation, question : <i>not yet</i>) / <b>still</b> (toujours, encore).</li>
<li><b>hard</b> = dur ; <b>hardly</b> = à peine. <b>late</b> = tard ; <b>lately</b> = récemment. <b>near</b> = près ; <b>nearly</b> = presque. <b>high</b> = haut ; <b>highly</b> = très.</li>
<li><b>soon / shortly</b> = bientôt ; <b>shortly after</b> = peu après.</li>
<li><b>approximately / nearly / almost</b> + nombre ; <b>only</b>, <b>just</b>.</li>
<li><b>even</b> (même) / <b>even if</b> (même si) / <b>even though</b> (bien que).</li>
<li><b>otherwise</b> = sinon ; <b>instead</b> = à la place ; <b>meanwhile</b> = entre-temps.</li></ul>
<p class="memo">🧠 <b>« -ly change le sens »</b> pour hard, late, near, high : à vérifier systématiquement.</p>` },

{ id: 'pair', g: 'Grammaire (Parts 5 et 6)', t: 'Corrélatifs et inversion', h: `
<ul><li><b>both</b> A <b>and</b> B ; <b>either</b> A <b>or</b> B ; <b>neither</b> A <b>nor</b> B ; <b>not only</b> A <b>but (also)</b> B ; <b>whether</b> A <b>or</b> B ; <b>between</b> A <b>and</b> B.</li>
<li>Inversion après un adverbe négatif en tête : <i><b>Not only did</b> sales rise…</i>, <i><b>Rarely has</b> the firm…</i>, <i><b>Only after</b> the audit <b>did</b> they…</i>, <i><b>No sooner</b> had … <b>than</b></i>, <i><b>Hardly</b> had … <b>when</b></i>.</li>
<li><i>so + adjectif + that</i> ; <i>such + (a) + nom + that</i>.</li></ul>
<p class="memo">🧠 Repère le <b>premier mot</b> de la paire dans la phrase : il impose le second (<b>Neither → Nor</b>, comme deux N).</p>` },

{ id: 'conn', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Connecteurs logiques (Part 6 surtout)', h: `
<table><tr><th>Relation</th><th>Connecteurs</th></tr>
<tr><td>Addition</td><td>in addition, moreover, furthermore, also, besides</td></tr>
<tr><td>Opposition</td><td>however, nevertheless, on the other hand, in contrast, even so</td></tr>
<tr><td>Conséquence</td><td>therefore, as a result, consequently, thus, accordingly</td></tr>
<tr><td>Exemple</td><td>for example, for instance, in particular</td></tr>
<tr><td>Temps / séquence</td><td>meanwhile, subsequently, afterward, in the meantime, beforehand</td></tr>
<tr><td>Alternative</td><td>instead, otherwise, alternatively</td></tr>
<tr><td>Résumé / précision</td><td>in short, in other words, indeed, in fact</td></tr></table>
<p>Méthode : lis la phrase <b>avant</b> et la phrase <b>après</b> le blanc, puis nomme la relation (addition ? opposition ? conséquence ?) avant de regarder les options.</p>
<p class="memo">🧠 <b>« Avant / Après / Relation »</b> : AAR, comme un rapport.</p>` },

{ id: 'ins', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Insertion de phrase (Part 6 et Part 7)', h: `
<p>Part 6 : une question par texte demande la <b>phrase entière</b> qui convient. Part 7 : « In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? »</p>
<ul><li>Cherche les <b>mots de reprise</b> dans la phrase à insérer : <i>this, these, such, it, they, also, however, as a result, the same</i>. Ils doivent renvoyer à quelque chose qui est juste avant.</li>
<li>Vérifie la <b>cohérence des temps</b> et des personnes (we/you).</li>
<li>Méfie-toi des phrases qui parlent du bon sujet mais d'un <b>détail non mentionné</b> ou contradictoire.</li>
<li>La phrase suivante doit aussi rester logique après l'insertion.</li></ul>
<p class="memo">🧠 <b>« Les petits mots pointent »</b> : this/these/also = flèches vers la phrase précédente.</p>` },

{ id: 'p7main', g: 'Stratégies Part 7', t: 'Idée principale et objectif du document', h: `
<p>Questions types : <i>What is the purpose of the e-mail? Why was the notice written? What is the article mainly about?</i></p>
<ul><li>Lis le <b>titre, l'objet</b> (Subject) et les 2 premières phrases ; l'objectif est souvent annoncé (<i>I am writing to…</i>).</li>
<li>Les options trop précises (un détail du 3e paragraphe) sont des pièges : l'idée principale couvre l'ensemble.</li></ul>
<p class="memo">🧠 <b>« Début + objet = but »</b>.</p>` },

{ id: 'p7detail', g: 'Stratégies Part 7', t: 'Questions de détail', h: `
<ul><li>Repère le <b>mot-clé</b> de la question (nom propre, date, nombre) et scanne le texte pour le retrouver.</li>
<li>La bonne réponse est souvent une <b>paraphrase</b> : <i>purchase → buy</i>, <i>complimentary → free</i>, <i>defective → damaged</i>.</li>
<li>Méfie-toi des chiffres et des dates : vérifie à quoi ils se rapportent exactement.</li></ul>
<p class="memo">🧠 <b>« Mot-clé → zone → paraphrase »</b>.</p>` },

{ id: 'p7infer', g: 'Stratégies Part 7', t: 'Inférence (suggested, implied, most likely)', h: `
<p>Questions : <i>What is suggested about…? What is most likely true? What can be inferred?</i></p>
<ul><li>La réponse n'est pas écrite mot pour mot mais elle est <b>prouvée</b> par le texte : tu dois pouvoir montrer la phrase qui la justifie.</li>
<li>Élimine les options qui demandent une supposition supplémentaire ou qui exagèrent (<i>always, all, never</i>).</li></ul>
<p class="memo">🧠 <b>« Inférer n'est pas inventer »</b> : une preuve dans le texte, sinon c'est faux.</p>` },

{ id: 'p7not', g: 'Stratégies Part 7', t: 'Questions NOT / vrai-faux', h: `
<p>Questions : <i>What is NOT mentioned / NOT true / NOT included?</i></p>
<ul><li>Vérifie chaque option une par une dans le texte ; coche celles qui sont présentes. Celle qui reste est la réponse.</li>
<li>Ces questions prennent du temps : si tu es en retard, réponds-y en dernier.</li></ul>
<p class="memo">🧠 <b>« NOT = 3 coches, 1 orpheline »</b>.</p>` },

{ id: 'p7syn', g: 'Stratégies Part 7', t: 'Synonyme en contexte', h: `
<p>Question : <i>In paragraph 2, line 3, the word "cover" is closest in meaning to…</i></p>
<ul><li>Le mot a souvent plusieurs sens ; les 4 options sont parfois <b>tous</b> des sens possibles. Seul le contexte décide.</li>
<li>Remplace le mot par chaque option dans la phrase et garde celle qui conserve le sens exact.</li></ul>
<p class="ex">Ex. : <i>The fee covers meals</i> → <b>includes</b> (pas <i>hides</i>, ni <i>reports</i>).</p>
<p class="memo">🧠 <b>« Remplace et relis »</b>.</p>` },

{ id: 'p7multi', g: 'Stratégies Part 7', t: 'Documents multiples : croiser les informations', h: `
<p>Dans les séries doubles et triples, au moins une question demande de <b>combiner deux documents</b> (ex. : un tarif dans une annonce + une date dans un e-mail).</p>
<ul><li>Lis la question : si elle mentionne un élément d'un document et demande une information qui n'y figure pas, elle exige un croisement.</li>
<li>Repère d'abord le type de chaque document (annonce, formulaire, e-mail, avis client) et ce qu'il contient.</li>
<li>Pièges : une option vraie dans un document mais qui ne répond pas à la question.</li></ul>
<p class="memo">🧠 <b>« Une question, deux preuves »</b>.</p>` },

{ id: 'p7intent', g: 'Stratégies Part 7', t: 'Intention de l\'auteur (« What does X mean when she writes… »)', h: `
<p>Dans les chats et SMS, une question demande le sens d'une expression (<i>"Sure thing"</i>, <i>"That works"</i>, <i>"I'm on it"</i>, <i>"Tell me about it"</i>).</p>
<ul><li>Lis le message <b>juste avant</b> : l'expression y répond.</li>
<li>Expressions courantes : <i>I'm on it</i> = je m'en occupe ; <i>That works for me</i> = ça me convient ; <i>Tell me about it</i> = à qui le dis-tu ; <i>No wonder</i> = pas étonnant ; <i>I'll pass</i> = je vais décliner ; <i>Not that I know of</i> = pas à ma connaissance.</li></ul>
<p class="memo">🧠 <b>« Une réplique répond toujours à la ligne d'avant »</b>.</p>` }
);

TOEIC.about = `
<h2>Le TOEIC Reading : format vérifié</h2>
<table class="tbl"><tr><th>Élément</th><th>Information</th><th>Source</th></tr>
<tr><td>Durée et nombre de questions</td><td>75 minutes, 100 questions (QCM, 4 choix)</td><td><a href="https://www.ets.org/toeic/about/listening-reading.html" target="_blank">ETS</a></td></tr>
<tr><td>Part 5 · Incomplete Sentences</td><td>30 questions</td><td><a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html" target="_blank">IIBC</a></td></tr>
<tr><td>Part 6 · Text Completion</td><td>16 questions, 4 par texte (mot, groupe de mots ou phrase)</td><td><a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html" target="_blank">IIBC</a></td></tr>
<tr><td>Part 7 · Reading Comprehension</td><td>29 questions sur documents simples + 25 sur documents multiples ; certaines demandent où placer une phrase</td><td><a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html" target="_blank">IIBC</a></td></tr>
<tr><td>Documents multiples</td><td>2 séries de doubles et 3 séries de triples, 5 questions chacune ; textes de type SMS / chat inclus ; questions « what does the writer mean »</td><td>ETS, présentation des mises à jour de 2018 (<a href="https://www.jams.tv/wp-content/uploads/2018/04/pdfs-TOEIC%202018%20Updates%20Detail.pdf" target="_blank">copie PDF</a>)</td></tr>
<tr><td>Score</td><td>Reading noté de 5 à 495 (total 10 à 990), score « scaled » et « equated » entre les versions</td><td><a href="https://www.ets.org/toeic/about/faq/product-specific-faq/toeic-listening-reading.html" target="_blank">FAQ ETS</a></td></tr></table>
<h3>Le score sur 495 de ce site</h3>
<p>ETS convertit le nombre de bonnes réponses en score selon une table propre à chaque version du test, et ne publie pas cette table. Le score affiché ici est donc une <b>estimation non officielle</b> : 97 bonnes réponses ou plus = 495, puis environ 5 points par question en moins. Je ne sais pas avec précision à combien de points correspond chaque erreur au vrai test.</p>
<h3>Questions officielles</h3>
<p>ETS met à disposition un test d'exemple gratuit, protégé par le droit d'auteur, que tu peux consulter directement : <a href="https://www.mx.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-sample-test.pdf" target="_blank">TOEIC Listening and Reading Sample Test (PDF, ETS)</a>. Je n'ai pas trouvé de questions officielles sous licence libre ; toutes les questions de ce site sont donc <b>originales</b>, rédigées au format du test.</p>
<h3>Autres ressources</h3>
<ul><li><a href="https://www.ets.org/toeic/test-takers/about/listening-reading.html" target="_blank">ETS – page candidats TOEIC Listening &amp; Reading</a></li>
<li><a href="https://www.etsglobal.org/fr/en/content/understanding-toeic-tests-scores" target="_blank">ETS Global – Understanding TOEIC tests scores</a></li></ul>`;
