/* Part 6 – série 2 : questions dépendant du contexte. Textes originaux. */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.p6.push(
{id:'p6-09',d:[{k:'E-mail',h:['To: Dana Whitaker','From: Harlow Dental Clinic','Date: April 3','Subject: Appointment reminder'],
t:`Dear Ms. Whitaker,
This is a reminder that you have a cleaning appointment with Dr. Simmons on Thursday, April 10, at 2:30 P.M. Please arrive ten minutes early so that our staff can {1} your insurance information.
{2}. If you need to change your appointment, please call us at least 24 hours in advance. Late cancellations may result in a $25 fee.
We look forward to {3} you. {4}, please note that our parking lot is closed for repaving this week; free street parking is available on Oak Avenue.`}],
qs:[
{o:['update','updating','updated','updates'],a:0,c:'inf',x:['So that + sujet + modal (can) + base verbale.','-ing : faux après « can ».','Participe : faux.','Forme conjuguée avec -s : faux après un modal.'],r:'Modal + base verbale.',m:'Can + verbe nu.'},
{o:['Our office has moved to the second floor of the same building','Dr. Simmons graduated in 2005','Teeth cleaning is recommended every year','We are hiring dental assistants'],a:0,c:'ins',x:['Information pratique liée au rendez-vous, cohérente avec la suite (parking).','Détail sans lien.','Conseil général sans lien avec ce rappel.','Hors sujet.'],r:'La phrase insérée doit servir le but du message (rappel pratique).',m:'But du texte = rendez-vous.'},
{o:['see','seeing','seen','be seeing'],a:1,c:'inf',x:['« To » est une préposition ici.','Look forward to + -ing.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Look forward to + -ing.',m:'TO + ING.'},
{o:['Therefore','Also','Instead','Otherwise'],a:1,c:'conn',x:['Conséquence : le parking n\'est pas une conséquence de ce qui précède.','Ajoute une information.','Substitution : faux.','Sinon : faux.'],r:'Ajout d\'information : also, in addition.',m:'Une info de plus = also.'}]},

{id:'p6-10',d:[{k:'Article',h:['Kessler Books Opens Second Store'],
t:`Independent bookseller Kessler Books opened its second location on Main Street last Friday. The store, which {1} more than 15,000 titles, also includes a café and a children\'s reading corner.
Owner Ruth Kessler said she had been looking for a second location for several years. "When this building became available, we {2} the opportunity immediately," she explained.
{3}. Ms. Kessler plans to host weekly author events at the new store, beginning with a talk by novelist Omar Siddiqui on June 12. {4} for the event is free but required.`}],
qs:[
{o:['stock','stocks','stocking','stocked'],a:1,c:'agree',x:['Pluriel : le sujet de la relative est « The store » (singulier).','Singulier, présent : la librairie propose.','-ing : pas de verbe conjugué.','Passé/participe : le texte décrit l\'offre actuelle.'],r:'Le verbe de la relative s\'accorde avec l\'antécédent.',m:'The store, which STOCKS.'},
{o:['seize','seized','will seize','are seizing'],a:1,c:'ctx',x:['Présent : le récit est au passé (became available).','Prétérit, cohérent avec « became ».','Futur : l\'occasion a déjà été saisie.','Présent progressif : incohérent.'],r:'En Part 6, le temps se choisit d\'après le contexte du texte.',m:'Became → seized.'},
{o:['The first Kessler Books store has operated on Elm Street since 2009','Main Street is closed to traffic on weekends','Novels are the most popular books in the country','The café sells sandwiches only on weekdays'],a:0,c:'ins',x:['Situe le premier magasin, cohérent avec « second location ».','Hors sujet.','Généralité hors sujet.','Détail sans lien avec la suite (événements).'],r:'Cohérence avec le thème du paragraphe.',m:'« Second » → parler du premier.'},
{o:['Register','Registration','Registered','Registering'],a:1,c:'wf',x:['Verbe : il faut un sujet nominal devant « is ».','Nom sujet.','Participe : faux.','-ing : possible comme gérondif, mais « Registration … is required » est la forme attendue.'],r:'Sujet de la phrase = nom.',m:'Inscription = registration.'}]},

{id:'p6-11',d:[{k:'Note de service',h:['To: All laboratory staff','From: Safety Office','Date: September 2'],
t:`As announced last month, the annual fire drill {1} on Tuesday, September 9, at 10:00 A.M. When the alarm sounds, all staff must leave the building by the nearest exit and gather in the north parking lot.
Before leaving, please make sure that all gas valves are closed and that chemical containers are {2} sealed. {3}.
The drill should last about twenty minutes. Supervisors will take attendance at the meeting point, so please do not leave the area until {4} name has been checked.`}],
qs:[
{o:['took place','has taken place','will take place','was taking place'],a:2,c:'ctx',x:['Passé : la note date du 2 septembre et l\'exercice est le 9.','Present perfect : l\'exercice n\'a pas encore eu lieu.','Futur : cohérent avec la date du document.','Passé progressif : faux.'],r:'Compare la date du document et la date de l\'événement.',m:'Date du mémo < date de l\'exercice → futur.'},
{o:['proper','properly','property','propriety'],a:1,c:'wf',x:['Adjectif : il modifie un participe.','Adverbe + participe passé.','Nom (propriété).','Nom (bienséance).'],r:'Adverbe devant un participe passé.',m:'Correctement fermé = properly sealed.'},
{o:['Do not use the elevators during the drill','The lab will purchase new microscopes','Visitors may park in the north lot','Coffee will be served after lunch'],a:0,c:'ins',x:['Consigne de sécurité cohérente avec l\'évacuation.','Hors sujet.','Contredit l\'usage du parking comme point de rassemblement.','Hors sujet.'],r:'Cohérence thématique.',m:'Évacuation → consignes.'},
{o:['its','their','your','our'],a:2,c:'ctx',x:['Its : renvoie à une chose.','Their : pas d\'antécédent pluriel clair.','Your : la note s\'adresse au personnel (« please do not leave »).','Our : point de vue de l\'émetteur, illogique.'],r:'Garde le même point de vue que le texte (impératif → you/your).',m:'Please… → your.'}]},

{id:'p6-12',d:[{k:'Lettre',h:['Dear Mr. Navarro,'],
t:`Thank you for your interest in the Senior Analyst position at Brightwater Energy. We were impressed by your {1} and your experience in renewable energy markets.
After careful consideration, however, we have decided to offer the position to a candidate whose background more closely matches our current needs. {2}.
We will keep your résumé on file and may contact you {3} a suitable position becomes available. Thank you again for the time you spent {4} with our team.
Sincerely,
Laura Chen, Human Resources`}],
qs:[
{o:['qualify','qualifications','qualified','qualifying'],a:1,c:'wf',x:['Verbe.','Nom après « your ».','Participe.','-ing.'],r:'Possessif + nom.',m:'Your + NOM.'},
{o:['This decision was a difficult one, given the strength of the applicant pool','We have hired you for the position','Brightwater was founded in 1998','Please start work on Monday'],a:0,c:'ins',x:['Adoucit le refus, cohérent avec la phrase précédente.','Contredit le refus.','Hors sujet.','Contredit le refus.'],r:'Repère la contradiction avec le texte.',m:'Refus → phrase de politesse.'},
{o:['if','unless','despite','whether'],a:0,c:'conj',x:['Si un poste se libère.','Sauf si : illogique.','Préposition.','Whether demande « or ».'],r:'If + présent pour une condition future.',m:'Si = if.'},
{o:['meet','meeting','to meet','met'],a:1,c:'inf',x:['Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Spend time + -ing.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Spend time / money + -ing.',m:'Spend … -ING.'}]},

{id:'p6-13',d:[{k:'Annonce (site web)',h:['Cityline Transit – Service Change'],
t:`Beginning Monday, March 4, Route 12 buses will no longer stop at Grant Street Station. The station is closing for six months while {1} platforms are being rebuilt.
Passengers who normally board at Grant Street can use the temporary stop on Pine Avenue, just two blocks away. {2}.
We understand that this change may cause some inconvenience. {3}, Route 12 buses will run every 10 minutes instead of every 15 during rush hour.
For real-time updates, download the Cityline app or visit our website. We thank you for your {4}.`}],
qs:[
{o:['its','their','his','it\'s'],a:0,c:'ctx',x:['Its = de la station (singulier).','Their : pas d\'antécédent pluriel.','His : personne.','It\'s = it is : impossible devant un nom.'],r:'Un déterminant possessif renvoie au bon antécédent.',m:'La station → its.'},
{o:['Signs have been posted to direct passengers to the new stop','Pine Avenue is famous for its restaurants','Bus fares will double next year','Grant Street Station opened in 1960'],a:0,c:'ins',x:['Aide pratique liée à l\'arrêt temporaire.','Hors sujet.','Information sans lien et alarmante.','Historique hors sujet.'],r:'Cohérence avec la phrase précédente.',m:'Nouvel arrêt → panneaux.'},
{o:['To reduce waiting times','Despite this','For example','In contrast'],a:0,c:'conn',x:['But : réduire l\'attente, cohérent avec la fréquence accrue.','Opposition : peu naturel.','Exemple : faux.','Contraste : faux.'],r:'Choisis le lien logique entre deux phrases.',m:'Plus de bus pour quoi ? Pour attendre moins.'},
{o:['patient','patience','patiently','patients'],a:1,c:'wf',x:['Adjectif/nom (malade).','Nom : la patience.','Adverbe.','Pluriel de patient (malades).'],r:'Possessif + nom ; attention patience ≠ patients.',m:'Patience ≠ patients.'}]},

{id:'p6-14',d:[{k:'E-mail',h:['To: Event volunteers','From: Sofia Brandt','Subject: Saturday\'s charity run'],
t:`Hi everyone,
Thank you for volunteering at Saturday\'s charity run. We expect more than 1,200 runners this year, {1} last year\'s record of 950.
Please arrive at the park no later than 6:30 A.M. When you arrive, check in at the blue tent, where you will receive {2} T-shirt and your assignment.
{3}. Water stations will be set up every two kilometers, and each station needs at least four volunteers.
If you have any questions, feel free to reply to this e-mail. {4}, you can call me at 555-0183.
Sofia`}],
qs:[
{o:['surpassing','surpassed','surpass','to be surpassed'],a:0,c:'part',x:['Participe -ing : ce qui dépasse le record.','Participe passé : sens passif faux.','Base : pas de verbe conjugué possible ici.','Passif : faux.'],r:'Proposition participiale de conséquence après virgule : -ing.',m:', -ING = ce qui en résulte.'},
{o:['yours','your','their','its'],a:1,c:'ctx',x:['Pronom possessif : ne peut pas précéder un nom.','Your : s\'adresse aux bénévoles.','Their : point de vue faux.','Its : chose.'],r:'Point de vue cohérent (you).',m:'Tu reçois → your.'},
{o:['Most volunteers will be assigned to the water stations','The race was founded by a local bank','Runners must pay a registration fee','The park has a large playground'],a:0,c:'ins',x:['Introduit la phrase suivante sur les stations d\'eau.','Hors sujet.','Concerne les coureurs, pas les bénévoles.','Hors sujet.'],r:'La phrase insérée prépare la suivante.',m:'Annonce le thème suivant.'},
{o:['Alternatively','Therefore','Similarly','Meanwhile'],a:0,c:'conn',x:['Autre option : appeler au lieu d\'écrire.','Conséquence : faux.','Comparaison : faux.','Pendant ce temps : faux.'],r:'Alternative : alternatively, or.',m:'Autre moyen = alternatively.'}]},

{id:'p6-15',d:[{k:'Communiqué de presse',h:['Norvik Foods Recalls Granola Bars'],
t:`Norvik Foods has announced a voluntary recall of its Honey Almond granola bars after the company discovered that some packages may contain peanuts, which are not listed on the label. The recall {1} only bars with an expiration date of October 2027.
No illnesses have been reported. {2}, the company is acting out of caution because peanuts can cause serious allergic reactions.
Customers should not eat the affected bars. {3}. Norvik Foods apologizes for the error and is reviewing its packaging procedures to ensure that similar problems do not happen {4}.`}],
qs:[
{o:['affects','effects','affected','is affected'],a:0,c:'voice',x:['Actif : le rappel concerne (+ objet).','Effects = nom ou « produire » : sens faux.','Participe : il faut un verbe conjugué.','Passif : il y a un objet.'],r:'Affect (verbe) / effect (nom).',m:'A = Action (verbe).'},
{o:['However','Therefore','For instance','Likewise'],a:0,c:'conn',x:['Opposition : aucune maladie, mais la société agit quand même.','Conséquence : illogique.','Exemple : faux.','Comparaison : faux.'],r:'Opposition.',m:'Pas de malades MAIS rappel.'},
{o:['They may return them to the store for a full refund','Granola is a healthy breakfast choice','The bars are sold in six flavors','Peanut prices have risen this year'],a:0,c:'ins',x:['Indique quoi faire des barres concernées.','Hors sujet.','Détail sans lien.','Hors sujet.'],r:'Consigne pratique après « should not eat ».',m:'Ne mangez pas → rapportez.'},
{o:['again','still','yet','already'],a:0,c:'adv',x:['De nouveau.','Toujours : faux.','Pas encore : faux.','Déjà : faux.'],r:'Again = de nouveau.',m:'Plus jamais = not … again.'}]},

{id:'p6-16',d:[{k:'Message interne',h:['From: Facilities','Subject: New recycling program'],
t:`Starting next month, our office will introduce a new recycling program. Separate bins for paper, plastic, and glass {1} in every kitchen and copy room.
To make the program a success, we ask all employees to rinse bottles and containers before {2} them in the bins. {3}.
The program is part of the company\'s goal of reducing waste by 40 percent over the next three years. Last year, we {4} our energy use by 15 percent, so we are confident that we can reach this new target.`}],
qs:[
{o:['will place','will be placed','have placed','placed'],a:1,c:'voice',x:['Actif : les bacs ne placent rien.','Passif futur, cohérent avec « Starting next month ».','Actif et temps faux.','Passé : contredit « next month ».'],r:'Voix + temps choisis d\'après le contexte.',m:'Les bacs SERONT placés.'},
{o:['put','putting','to put','puts'],a:1,c:'inf',x:['Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Before (préposition) + -ing.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Préposition + -ing.',m:'Before + ING.'},
{o:['Items that are not clean cannot be recycled','The kitchen will be repainted in May','New coffee machines have been ordered','Employees may work from home on Fridays'],a:0,c:'ins',x:['Justifie la consigne de rinçage.','Hors sujet.','Hors sujet.','Hors sujet.'],r:'La phrase insérée explique la consigne précédente.',m:'Consigne → raison.'},
{o:['reduce','reduced','will reduce','have reduced'],a:1,c:'ctx',x:['Présent : faux avec « Last year ».','Prétérit + last year.','Futur : faux.','Present perfect : faux avec un repère passé.'],r:'Last year → prétérit.',m:'LAST year = prétérit.'}]},

{id:'p6-17',d:[{k:'Avis client',h:['Review: Alpine Gear 40L Backpack ★★★★★'],
t:`I bought this backpack for a two-week hiking trip in Norway, and it {1} my expectations. Even when fully packed, it felt light and comfortable on my shoulders.
The material is waterproof, which was {2} useful because it rained almost every day. {3}.
My only suggestion would be to add a separate pocket for a water bottle. {4}, I highly recommend this backpack to anyone who enjoys long hikes.`}],
qs:[
{o:['exceeded','exceeds','will exceed','exceeding'],a:0,c:'ctx',x:['Prétérit : voyage terminé (bought, felt).','Présent : le récit est au passé.','Futur : faux.','Pas de verbe conjugué.'],r:'Temps cohérent avec le récit (bought, felt, rained).',m:'Récit au passé.'},
{o:['particular','particularly','particularity','particularize'],a:1,c:'wf',x:['Adjectif.','Adverbe + adjectif.','Nom.','Verbe.'],r:'Adverbe devant un adjectif.',m:'Particulièrement utile.'},
{o:['All of my clothes stayed completely dry','The flight to Oslo was delayed','Norway has many national parks','I usually travel with a suitcase'],a:0,c:'ins',x:['Conséquence directe de l\'imperméabilité.','Hors sujet.','Généralité.','Contredit l\'usage du sac.'],r:'La phrase insérée prolonge l\'idée précédente.',m:'Imperméable → vêtements secs.'},
{o:['Otherwise','Therefore','Similarly','Moreover'],a:0,c:'conn',x:['À part cela (en dehors de cette suggestion).','Conséquence : illogique.','Comparaison : faux.','Addition : moins logique après une critique.'],r:'Otherwise = à part ça / sinon.',m:'À part ce détail = otherwise.'}]},

{id:'p6-18',d:[{k:'E-mail',h:['To: Ms. Ines Duarte','From: Coastal Realty','Subject: Your rental application'],
t:`Dear Ms. Duarte,
Thank you for applying to rent the two-bedroom apartment at 48 Harbor Road. We are pleased to inform you that your application {1}.
To complete the process, please sign the lease agreement that is attached to this e-mail and return it by Friday. {2}.
The apartment will be available from June 1. On that day, our agent will meet you at the property to hand over the keys and {3} the condition of the unit with you.
If you have any questions, do not hesitate to contact me. I look forward to {4} you as a tenant.
Sincerely,
Mark Ellis, Leasing Manager`}],
qs:[
{o:['has been approved','has approved','approves','is approving'],a:0,c:'voice',x:['Passif : la demande a été acceptée.','Actif : la demande n\'approuve rien.','Actif.','Actif.'],r:'Sujet qui subit → passif.',m:'La demande EST acceptée.'},
{o:['A security deposit of one month\'s rent is also due at that time','The building has a rooftop garden','We have many apartments for sale','Harbor Road is near the beach'],a:0,c:'ins',x:['Complète les formalités (also).','Description sans lien avec la procédure.','Location ≠ vente.','Hors sujet.'],r:'« Also » + même thème (formalités).',m:'Also = encore une formalité.'},
{o:['inspect','inspecting','inspected','inspection'],a:0,c:'para',x:['Parallélisme : to hand over … and (to) inspect.','-ing : rompt le parallélisme.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Nom.'],r:'Parallélisme après « and ».',m:'And copie la forme.'},
{o:['welcome','welcoming','welcomed','be welcoming'],a:1,c:'inf',x:['Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Look forward to + -ing.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Look forward to + -ing.',m:'TO + ING.'}]},

{id:'p6-19',d:[{k:'Article (bulletin d\'entreprise)',h:['Employee Spotlight: Grace Wu'],
t:`This month\'s spotlight is on Grace Wu, who joined our customer service team three years ago. Last quarter, Ms. Wu received the highest customer satisfaction rating in the company, with 98 percent of customers {1} her service as "excellent."
Before joining us, Ms. Wu worked as a hotel receptionist, {2} she developed her talent for solving problems quickly. {3}.
In her free time, Ms. Wu enjoys painting and volunteers at a local animal shelter. Please join us in congratulating her on her {4} achievement.`}],
qs:[
{o:['rate','rating','rated','rates'],a:1,c:'part',x:['Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','With + nom + -ing (sens actif : les clients notent).','Passif : faux, ce sont les clients qui notent.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'With + nom + -ing / -ed selon le sens actif ou passif.',m:'Les clients NOTENT : -ing.'},
{o:['which','where','when','that'],a:1,c:'rel',x:['Il faudrait « in which ».','Lieu (l\'hôtel / ce poste).','Temps : moins logique ici.','Pas après virgule.'],r:'Where = dans lequel (lieu, situation).',m:'Un lieu → where.'},
{o:['Her colleagues often ask her for advice on difficult cases','The hotel industry is growing fast','Our company was founded in 2001','Customer service hours are 9 to 5'],a:0,c:'ins',x:['Illustre son talent mentionné juste avant.','Généralité.','Hors sujet.','Hors sujet.'],r:'Cohérence avec la phrase précédente.',m:'Talent → exemple.'},
{o:['outstand','outstanding','outstandingly','outstood'],a:1,c:'wf',x:['Inexistant.','Adjectif : remarquable.','Adverbe.','Inexistant.'],r:'Possessif + adjectif + nom.',m:'Her + adjectif + nom.'}]},

{id:'p6-20',d:[{k:'Avis',h:['Notice to Library Users'],
t:`The Riverside Library is upgrading its computer system. As a result, the online catalog will be unavailable from Friday evening until Monday morning. During this time, books can still be borrowed and returned at the front desk, {1} renewals must be done in person.
{2}. Once the upgrade is complete, users will be able to reserve study rooms and pay fines online.
We apologize for any inconvenience and thank you for your patience. If you have any questions, please ask a member of {3} staff. Library hours {4} unchanged.`}],
qs:[
{o:['but','so','or','because'],a:0,c:'conj',x:['Opposition : on peut emprunter, mais les renouvellements se font sur place.','Conséquence : moins logique.','Alternative : faux.','Cause : faux.'],r:'But relie deux idées opposées.',m:'Possible MAIS…'},
{o:['The new system will offer several useful features','The library was built in 1972','Most users prefer printed books','Fines have been canceled permanently'],a:0,c:'ins',x:['Annonce la phrase suivante (nouvelles fonctions).','Historique.','Généralité.','Contredit « pay fines online ».'],r:'La phrase insérée annonce ce qui suit.',m:'Annonce → détail.'},
{o:['our','your','theirs','their'],a:0,c:'ctx',x:['Our staff : l\'émetteur est la bibliothèque (« We apologize »).','Your : le personnel n\'appartient pas aux usagers.','Theirs : pronom, ne précède pas un nom.','Their : faux.'],r:'Point de vue de l\'émetteur : we → our.',m:'We… → our.'},
{o:['remain','remains','remaining','are remained'],a:0,c:'agree',x:['Pluriel : « hours ».','Singulier : faux.','Pas de verbe conjugué.','Remain est intransitif : pas de passif.'],r:'Accord avec « hours » ; remain + adjectif.',m:'Hours REMAIN.'}]}
);
