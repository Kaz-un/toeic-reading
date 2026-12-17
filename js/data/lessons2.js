/* Leçons complémentaires : nouveaux types de questions */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.lessons.push(
{ id: 'types', g: 'Méthode', t: 'Tous les types de questions des Parts 5, 6 et 7', h: `
<p>Le guide officiel d'ETS décrit la Part 5 et la Part 6 comme le choix du mot, du groupe de mots ou de la phrase qui complète le texte, et la Part 7 comme des questions sur ce qui est dit ou suggéré, le sens d'une expression utilisée par un auteur, le sens d'un mot en contexte, ce qui est le plus probable et le problème mentionné. Le classement détaillé ci-dessous vient des manuels de préparation ; chaque type a sa catégorie et sa leçon sur ce site.</p>
<h3>Part 5 (30 questions)</h3>
<table><tr><th>Famille</th><th>Types (catégories du site)</th></tr>
<tr><td>Forme du mot</td><td>Nature des mots · Participes -ing/-ed · Noms composés · Adjectifs composés et nombres</td></tr>
<tr><td>Verbe</td><td>Temps · Voix passive · Accord · Gérondif/infinitif · Modaux · Causatif · Conditionnel et subjonctif</td></tr>
<tr><td>Mots outils</td><td>Prépositions · Conjonctions vs prépositions · Pronoms relatifs · Pronoms · Articles et déterminants · Quantifieurs · Mots en -ever</td></tr>
<tr><td>Structure</td><td>Comparatifs · Corrélatifs et inversion · Parallélisme</td></tr>
<tr><td>Sens</td><td>Vocabulaire et collocations · Verbes à particule · Adverbes pièges · Connecteurs</td></tr></table>
<h3>Part 6 (16 questions, 4 textes)</h3>
<ul><li>Les mêmes types que la Part 5, mais la réponse dépend souvent du <b>contexte</b> (temps, pronom, mot de liaison). Voir la leçon « Cohérence avec le contexte ».</li><li>Une question par texte : choisir la <b>phrase entière</b> qui convient (insertion).</li></ul>
<h3>Part 7 (54 questions)</h3>
<ul><li>Idée principale, objectif du document</li><li>Détail précis</li><li>Inférence (suggested, implied, most likely)</li><li>NOT / vrai-faux</li><li>Synonyme en contexte</li><li>Intention de l'auteur dans un chat ou un SMS</li><li>Placement d'une phrase [1] à [4]</li><li>Destinataire, lieu, type de document (for whom, where would it appear)</li><li>Demande, action, suite probable (asked to do, will most likely do next)</li><li>Croisement de deux ou trois documents</li></ul>
<p class="src">Source : ETS, <a href="https://www.fr.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf" target="_blank">TOEIC Listening and Reading Examinee Handbook</a>.</p>` },

{ id: 'docs', g: 'Stratégies Part 7', t: 'Les types de documents de la Part 7 et où chercher', h: `
<p>Le guide ETS cite notamment des articles de journaux et de magazines, des e-mails et des messageries instantanées. On rencontre aussi des avis, formulaires, factures, programmes, pages web, annonces, avis clients et lettres.</p>
<table><tr><th>Document</th><th>Où regarder en premier</th></tr>
<tr><td>E-mail / lettre</td><td>Objet, première phrase (but), dernière phrase (demande), signature (qui écrit)</td></tr>
<tr><td>Avis / note de service</td><td>Titre, dates, consignes (please, must, should)</td></tr>
<tr><td>Annonce / offre d'emploi</td><td>Conditions (required vs preferred), dates limites, comment postuler</td></tr>
<tr><td>Facture / bon de commande / tableau</td><td>Chiffres, quantités, totaux ; souvent croisés avec un e-mail</td></tr>
<tr><td>Article</td><td>Titre et 1er paragraphe (sujet), citations (qui dit quoi)</td></tr>
<tr><td>Chat / SMS</td><td>Heures, noms, la ligne juste avant l'expression demandée</td></tr>
<tr><td>Page web / FAQ</td><td>Intertitres et conditions (if, unless, only)</td></tr></table>
<p class="memo">🧠 <b>« Type, titre, question »</b> : identifie le type de document, lis le titre, puis va chercher la réponse.</p>` },

{ id: 'caus', g: 'Grammaire (Parts 5 et 6)', t: 'Causatif : have, get, make, let', h: `
<table><tr><th>Structure</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>have + chose + participe passé</td><td>faire faire (par un professionnel)</td><td>We <b>had the carpets cleaned</b>.</td></tr>
<tr><td>get + chose + participe passé</td><td>faire faire (plus familier)</td><td>She <b>got her visa renewed</b>.</td></tr>
<tr><td>have + personne + base verbale</td><td>faire faire à quelqu'un</td><td>I'll <b>have my assistant call</b> you.</td></tr>
<tr><td>get + personne + to + verbe</td><td>convaincre quelqu'un de</td><td>We <b>got the supplier to lower</b> the price.</td></tr>
<tr><td>make + personne + base verbale</td><td>obliger</td><td>The rules <b>make us wear</b> badges.</td></tr>
<tr><td>let + personne + base verbale</td><td>laisser, permettre</td><td>The app <b>lets users track</b> orders.</td></tr></table>
<p class="trap">⚠️ <i>Allow / permit / enable / require</i> + personne + <b>to</b> ; <i>let / make / have</i> + personne + verbe <b>sans to</b>.</p>
<p class="memo">🧠 <b>« Let, Make, Have : pas de TO »</b> (LMH, comme « Laisse Mon Habit »).</p>` },

{ id: 'ever', g: 'Grammaire (Parts 5 et 6)', t: 'Whoever, whatever, whichever, however, whenever', h: `
<ul><li><b>whoever</b> = quiconque, la personne qui (sujet) : <i><b>Whoever</b> arrives first should unlock the door.</i></li>
<li><b>whatever</b> = tout ce que, quoi que : <i>Take <b>whatever</b> you need.</i></li>
<li><b>whichever</b> + nom = quel que soit (choix limité) : <i>Choose <b>whichever</b> date suits you.</i></li>
<li><b>whenever</b> = chaque fois que, quand que ce soit ; <b>wherever</b> = où que.</li>
<li><b>however</b> + adjectif/adverbe = aussi… que : <i><b>However</b> busy you are, reply within a day.</i></li></ul>
<p class="trap">⚠️ <i>Who</i> a besoin d'un antécédent (<i>the person who</i>) ; <i>whoever</i> n'en a pas.</p>
<p class="memo">🧠 <b>« -ever = n'importe qui / quoi / quand »</b>.</p>` },

{ id: 'num', g: 'Grammaire (Parts 5 et 6)', t: 'Adjectifs composés et nombres', h: `
<ul><li>Nombre + nom placé <b>avant</b> un nom = adjectif composé, avec trait d'union et <b>sans s</b> : <i>a <b>three-day</b> conference</i>, <i>a <b>20-page</b> report</i>, <i>a <b>five-year</b> contract</i>.</li>
<li>Après le verbe, on garde le pluriel : <i>The conference lasts <b>three days</b>.</i></li>
<li>Ordinaux : <i>the <b>third</b> quarter</i>, <i>for the <b>second</b> time</i>.</li>
<li>Pourcentages : <i>a 10 percent increase / an increase <b>of</b> 10 percent / increased <b>by</b> 10 percent</i>.</li>
<li>Autres composés : <i>well-known, long-term, full-time, state-of-the-art, cost-effective, user-friendly</i>.</li></ul>
<p class="memo">🧠 <b>« Devant le nom, le nombre perd son s »</b> : a ten-minute break.</p>` },

{ id: 'phr', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Verbes à particule (phrasal verbs) du TOEIC', h: `
<table><tr><th>Verbe</th><th>Sens</th></tr>
<tr><td>carry out</td><td>réaliser, mener (une étude)</td></tr><tr><td>fill out / fill in</td><td>remplir (un formulaire)</td></tr>
<tr><td>set up</td><td>installer, mettre en place</td></tr><tr><td>turn down</td><td>refuser</td></tr>
<tr><td>call off</td><td>annuler</td></tr><tr><td>put off</td><td>reporter</td></tr>
<tr><td>look into</td><td>examiner, enquêter sur</td></tr><tr><td>come up with</td><td>trouver (une idée)</td></tr>
<tr><td>run out of</td><td>manquer de, épuiser</td></tr><tr><td>take over</td><td>reprendre, prendre la direction</td></tr>
<tr><td>hand out</td><td>distribuer</td></tr><tr><td>hand in</td><td>remettre</td></tr>
<tr><td>drop off</td><td>déposer</td></tr><tr><td>pick up</td><td>aller chercher, récupérer</td></tr>
<tr><td>follow up (on)</td><td>faire le suivi de</td></tr><tr><td>sign up (for)</td><td>s'inscrire</td></tr>
<tr><td>go over</td><td>relire, passer en revue</td></tr><tr><td>lay off</td><td>licencier</td></tr>
<tr><td>phase out</td><td>supprimer progressivement</td></tr><tr><td>back up</td><td>sauvegarder, soutenir</td></tr></table>
<p class="memo">🧠 La particule donne souvent la direction : <b>out</b> = jusqu'au bout / dehors, <b>up</b> = complètement, <b>off</b> = arrêt / séparation.</p>` },

{ id: 'det', g: 'Grammaire (Parts 5 et 6)', t: 'Articles et déterminants (a, an, the, aucun article)', h: `
<ul><li><b>a / an</b> + nom dénombrable singulier, première mention. <i>an</i> devant un <b>son</b> voyelle : <i>an hour, an MBA, a university, a one-time fee</i>.</li>
<li><b>the</b> : chose précise ou déjà connue, superlatif, ordinal, nom unique (<i>the CEO, the Internet</i>).</li>
<li><b>Aucun article</b> : indénombrable ou pluriel au sens général (<i>Information is power</i>, <i>Prices are rising</i>).</li>
<li>Indénombrables fréquents : <i>advice, equipment, furniture, information, luggage, merchandise, feedback, research, staff (collectif)</i> : jamais de <i>a</i>, jamais de <i>s</i>.</li>
<li>Déterminants : <i>this/that</i> + singulier, <i>these/those</i> + pluriel ; <i>each/every</i> + singulier.</li></ul>
<p class="memo">🧠 <b>« A pour un son, pas pour une lettre »</b> : a European client, an honest answer.</p>` },

{ id: 'para', g: 'Grammaire (Parts 5 et 6)', t: 'Parallélisme', h: `
<p>Les éléments reliés par <b>and, or, but, as well as, both…and, either…or, not only…but also, rather than</b> doivent avoir <b>la même forme</b>.</p>
<p class="ex">The job involves <b>planning</b> events, <b>managing</b> budgets, and <b>negotiating</b> contracts. (3 × -ing)<br>The new system is <b>faster</b>, <b>cheaper</b>, and <b>easier</b> to use. (3 comparatifs)<br>Staff can <b>submit</b> requests online or <b>call</b> the help desk. (2 bases verbales)</p>
<p class="memo">🧠 <b>« And copie la forme »</b> : regarde l'élément de l'autre côté de <i>and</i>.</p>` },

{ id: 'mod', g: 'Grammaire (Parts 5 et 6)', t: 'Modaux : obligation, possibilité, reproche', h: `
<table><tr><th>Modal</th><th>Sens</th></tr>
<tr><td>must / have to</td><td>obligation (must = règle, have to = contrainte extérieure)</td></tr>
<tr><td>must not ≠ don't have to</td><td>interdiction ≠ absence d'obligation</td></tr>
<tr><td>should / ought to</td><td>conseil, ce qui est attendu</td></tr>
<tr><td>may / might / could</td><td>possibilité</td></tr>
<tr><td>should have + pp</td><td>reproche : aurait dû</td></tr>
<tr><td>could have + pp</td><td>possibilité passée non réalisée : aurait pu</td></tr>
<tr><td>must have + pp</td><td>déduction sur le passé : a dû</td></tr></table>
<p>Après un modal : <b>base verbale</b> sans to (sauf <i>ought to, have to</i>) ; au passif : <i>must <b>be signed</b></i>.</p>
<p class="memo">🧠 <b>« Modal + verbe nu »</b>.</p>` },

{ id: 'compn', g: 'Grammaire (Parts 5 et 6)', t: 'Noms composés (sales figures, safety regulations)', h: `
<p>En anglais, un nom peut en qualifier un autre : le premier reste au <b>singulier</b> et joue le rôle d'adjectif.</p>
<ul><li><i>customer satisfaction, safety regulations, expense report, job opening, application form, product launch, budget proposal, staff meeting, delivery date, travel arrangements, maintenance work</i>.</li>
<li>Exceptions avec s : <i><b>sales</b> figures, <b>savings</b> account, <b>customs</b> office, <b>human resources</b> department</i>.</li></ul>
<p class="trap">⚠️ Ne mets pas un adjectif quand l'expression figée utilise un nom : <i>safety regulations</i> (pas <i>safe regulations</i>), <i>security reasons</i>.</p>
<p class="memo">🧠 <b>« Le premier nom ne prend pas de s »</b> (sauf sales, savings, customs).</p>` },

{ id: 'ctx', g: 'Vocabulaire et logique (Parts 5 et 6)', t: 'Part 6 : la réponse dépend du contexte', h: `
<p>En Part 6, plusieurs options sont souvent grammaticalement correctes dans la phrase seule. C'est le <b>reste du texte</b> qui décide.</p>
<ul><li><b>Temps</b> : regarde la date du document et les autres verbes. Un e-mail daté du 3 mai qui parle d'un événement « next week » → futur.</li>
<li><b>Pronoms et déterminants</b> : <i>it / they / this / these</i> doivent renvoyer au bon nom (singulier ou pluriel).</li>
<li><b>Vocabulaire</b> : le mot doit correspondre à ce que le texte décrit avant et après (une « renovation » si on parle de travaux).</li>
<li><b>Point de vue</b> : <i>we</i> (l'entreprise) / <i>you</i> (le client).</li></ul>
<p class="memo">🧠 <b>« Lis la phrase d'avant et celle d'après »</b> avant de répondre.</p>` },

{ id: 'p7aud', g: 'Stratégies Part 7', t: 'Destinataire, lieu et type de document', h: `
<p>Questions : <i>For whom is the notice intended? Where would the notice most likely be found? Who most likely is Ms. X? What type of business is…?</i></p>
<ul><li>Cherche les <b>indices de vocabulaire</b> : <i>tenants</i> → immeuble ; <i>passengers</i> → transport ; <i>patients</i> → santé.</li>
<li>Regarde les <b>en-têtes</b> (To:, From:, logo, adresse) et la signature.</li>
<li>Combine au moins deux indices avant de conclure.</li></ul>
<p class="memo">🧠 <b>« Qui parle à qui, et où ? »</b></p>` },

{ id: 'p7req', g: 'Stratégies Part 7', t: 'Demande, action et suite probable', h: `
<p>Questions : <i>What is X asked to do? What will X most likely do next? What does X offer to do? What is X instructed to do?</i></p>
<ul><li>Demandes : cherche <i>please, could you, I would appreciate, make sure, be sure to</i> ; souvent en <b>fin</b> de document.</li>
<li>Suite probable : cherche <i>I will, we plan to, next step, once…</i></li>
<li>Offres : <i>I can, I'd be happy to, Let me, Would you like me to</i>.</li></ul>
<p class="memo">🧠 <b>« Demande en fin d'e-mail »</b>.</p>` }
);
