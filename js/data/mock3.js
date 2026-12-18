/* Mock Test 3 – 100 questions originales au format officiel du TOEIC Reading */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.mocks.push({id:'mock3',title:'Mock Test 3',
p5:[
{id:'m3-01',c:'wf',s:'The museum\'s latest exhibition has received ____ reviews from art critics.',o:['favor','favorable','favorably','favorite'],a:1,x:['Nom/verbe : il faut un adjectif devant « reviews ».','Adjectif : des critiques favorables.','Adverbe : ne qualifie pas un nom.','Favori : sens faux (des critiques « préférées »).'],r:'Adjectif + nom.',m:'Un nom porte un adjectif.'},
{id:'m3-02',c:'pron',s:'Ms. Novak and her team presented ____ findings to the board on Monday.',o:['they','them','their','theirs'],a:2,x:['Sujet : faux devant un nom.','Complément : faux devant un nom.','Déterminant possessif + nom.','Pronom possessif : ne précède pas un nom.'],r:'Devant un nom : déterminant possessif.',m:'Devant un nom, their.'},
{id:'m3-03',c:'prep',s:'The shuttle bus departs from the hotel lobby every 20 minutes ____ 6 A.M. and 11 P.M.',o:['from','between','during','within'],a:1,x:['From demande « to ».','Between … and.','During + nom de période.','Within + durée.'],r:'Between A and B ; from A to B.',m:'AND → between.'},
{id:'m3-04',c:'voice',s:'The annual report ____ to shareholders by the end of March.',o:['will mail','will be mailed','is mailing','mails'],a:1,x:['Actif : le rapport n\'envoie rien.','Passif futur.','Actif progressif : faux.','Actif présent : faux.'],r:'Sujet qui subit, pas d\'objet → passif.',m:'Pas d\'objet ? Passif.'},
{id:'m3-05',c:'coll',s:'Mr. Tanaka was asked to ____ the meeting in the director\'s absence.',o:['chair','seat','sit','table'],a:0,x:['Chair a meeting = présider.','Seat = faire asseoir.','Sit est intransitif.','Table a proposal = soumettre (GB) : pas « a meeting ».'],r:'Chair a meeting / a committee.',m:'Le président = the chair.'},
{id:'m3-06',c:'tense',s:'Ms. Abara ____ in the accounting department since she graduated.',o:['works','worked','has worked','will work'],a:2,x:['Présent simple : incompatible avec since.','Prétérit : incompatible avec since.','Present perfect + since.','Futur : faux.'],r:'Since → present perfect.',m:'Since = has/have.'},
{id:'m3-07',c:'conj',s:'____ the weather improves, the outdoor concert will be moved indoors.',o:['If','Unless','Because','Although'],a:1,x:['« Si le temps s\'améliore, on déplace à l\'intérieur » : illogique.','Unless = à moins que.','Cause : illogique.','Concession : illogique.'],r:'Unless = if … not.',m:'UNLESS = sauf si.'},
{id:'m3-08',c:'wf',s:'The new policy is designed to make the hiring process more ____.',o:['transparent','transparently','transparency','transparence'],a:0,x:['Make + objet + adjectif.','Adverbe.','Nom.','Nom rare et faux ici.'],r:'Make + objet + (more) + adjectif.',m:'Rendre + adjectif.'},
{id:'m3-09',c:'rel',s:'Applicants ____ forms are incomplete will be contacted by e-mail.',o:['who','whose','whom','which'],a:1,x:['Who + verbe.','Whose + nom (forms).','Complément.','Chose.'],r:'Whose + nom.',m:'Dont les formulaires.'},
{id:'m3-10',c:'inf',s:'The firm is considering ____ a second office in Singapore.',o:['open','to open','opening','opened'],a:2,x:['Base.','Consider + to : faux.','Consider + -ing.','Participe.'],r:'Consider + -ing.',m:'Consider -ING.'},
{id:'m3-11',c:'agree',s:'The cost of the repairs ____ higher than the original estimate.',o:['were','was','have been','are'],a:1,x:['Pluriel : le noyau est « cost ».','Singulier.','Pluriel.','Pluriel.'],r:'Accord avec le noyau du sujet.',m:'Barre le « of… ».'},
{id:'m3-12',c:'comp',s:'The second edition of the guidebook is ____ more detailed than the first.',o:['very','much','such','most'],a:1,x:['Very ne renforce pas un comparatif.','Much + comparatif.','Such + nom.','Superlatif : faux.'],r:'Much / far + comparatif.',m:'MUCH more.'},
{id:'m3-13',c:'caus',s:'The hotel manager had the broken window ____ the same afternoon.',o:['replace','replaced','replacing','to replace'],a:1,x:['Base : faux avec une chose.','Have + chose + pp.','-ing : faux.','To : faux.'],r:'Have + chose + participe passé.',m:'La fenêtre EST remplacée.'},
{id:'m3-14',c:'quant',s:'____ of the participants received a certificate at the end of the course.',o:['Every','Each','Whole','Much'],a:1,x:['Every n\'est pas suivi de « of ».','Each of + pluriel.','Whole : the whole + singulier.','Indénombrable.'],r:'Each of the + pluriel ; every + singulier (sans of).',m:'EACH OF, jamais every of.'},
{id:'m3-15',c:'subj',s:'The committee requires that every proposal ____ a detailed budget.',o:['includes','include','included','including'],a:1,x:['-s : faux.','Subjonctif : base verbale.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Require that + base.',m:'Exigence = verbe tout nu.'},
{id:'m3-16',c:'coll',s:'The company plans to ____ its workforce by 10 percent over the next two years.',o:['expand','extend','enlarge','prolong'],a:0,x:['Expand the workforce = augmenter les effectifs.','Extend = prolonger (une date).','Enlarge = agrandir (un objet, une photo).','Prolong = prolonger dans le temps.'],r:'Expand a business / a workforce.',m:'Expand = développer.'},
{id:'m3-17',c:'part',s:'The ____ customer received a full refund and a discount on her next order.',o:['disappointing','disappointed','disappoint','disappointment'],a:1,x:['-ing : qui déçoit.','-ed : déçue.','Verbe.','Nom.'],r:'-ed = ce que ressent la personne.',m:'-ED = Éprouvé.'},
{id:'m3-18',c:'phr',s:'The marketing team will come ____ with a new slogan by Friday.',o:['up','out','in','over'],a:0,x:['Come up with = trouver.','Come out = sortir.','Come in = entrer.','Come over = passer.'],r:'Come up with an idea.',m:'L\'idée MONTE.'},
{id:'m3-19',c:'adv',s:'The renovation is ____ on schedule, despite a two-day delay last month.',o:['still','yet','already','ever'],a:0,x:['Toujours dans les temps.','Négatif.','Déjà : sens faux.','Jamais : faux.'],r:'Still = toujours (situation qui continue).',m:'STILL = toujours.'},
{id:'m3-20',c:'num',s:'Employees are entitled to a ____ break after four hours of work.',o:['30-minutes','30-minute','30 minutes','thirty-minutes'],a:1,x:['Pas de s.','Adjectif composé.','Pas de trait d\'union devant un nom : faux.','Pas de s.'],r:'Nombre-nom singulier devant un nom.',m:'Devant le nom, pas de s.'},
{id:'m3-21',c:'conn',s:'The supplier offered a lower price; ____, the quality of its materials was poor.',o:['however','therefore','moreover','likewise'],a:0,x:['Opposition.','Conséquence.','Addition.','Comparaison.'],r:'Opposition : however.',m:'Prix bas MAIS qualité faible.'},
{id:'m3-22',c:'det',s:'Please send us ____ updated list of attendees by Thursday.',o:['a','an','the','any'],a:1,x:['Son voyelle : faux.','An + son voyelle (updated).','The : possible seulement si la liste était déjà connue ; ici « an updated list » est la forme attendue.','Any : faux.'],r:'An devant un son voyelle.',m:'An updated.'},
{id:'m3-23',c:'pair',s:'The position requires ____ a valid driver\'s license and a clean driving record.',o:['either','both','neither','whether'],a:1,x:['Or.','And.','Nor.','Or.'],r:'Both … and.',m:'AND → BOTH.'},
{id:'m3-24',c:'mod',s:'Visitors ____ wear a badge at all times while inside the plant.',o:['must','might','would','could have'],a:0,x:['Obligation.','Possibilité.','Conditionnel.','Passé : faux.'],r:'Must = obligation (règle).',m:'Règle = must.'},
{id:'m3-25',c:'compn',s:'The ____ department is responsible for hiring and training new staff.',o:['human resource','human resources','humans resources','human resourcing'],a:1,x:['Sans s : l\'expression figée prend un s.','Human resources (department).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Exceptions avec s : human resources, sales, customs.',m:'HR = human resourceS.'},
{id:'m3-26',c:'wf',s:'Ms. Clarke handled the client\'s complaint ____ and professionally.',o:['calm','calmly','calmness','calmed'],a:1,x:['Adjectif.','Adverbe, parallèle à « professionally ».','Nom.','Participe.'],r:'Parallélisme d\'adverbes.',m:'And copie la forme.'},
{id:'m3-27',c:'ever',s:'The manager will reward ____ submits the best cost-saving idea.',o:['whoever','whomever','whatever','who'],a:0,x:['Sujet de « submits ».','Complément : faux.','Chose.','Sans antécédent : faux.'],r:'Whoever = la personne qui.',m:'-EVER = n\'importe qui.'},
{id:'m3-28',c:'prep',s:'All orders placed ____ December 15 will be delivered before the holidays.',o:['prior to','previously','prior','in advance'],a:0,x:['Prior to + nom = avant.','Adverbe.','Adjectif.','Adverbe : il faudrait « in advance of ».'],r:'Prior to = before.',m:'Prior TO.'},
{id:'m3-29',c:'coll',s:'The hotel offers a ____ airport shuttle to all guests.',o:['complimentary','complementary','compliant','competent'],a:0,x:['Gratuit.','Complémentaire.','Conforme.','Compétent.'],r:'Complimentary = offert.',m:'complIment = gratuit.'},
{id:'m3-30',c:'tense',s:'The new software ____ next Monday, so all staff should attend the training this week.',o:['was installed','has been installed','will be installed','is installing'],a:2,x:['Passé : contredit next Monday.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Futur passif.','Actif : faux.'],r:'Repère futur + passif.',m:'Next Monday = will.'}
],
p6:[
{id:'m3-p6-1',d:[{k:'E-mail',h:['To: All staff','From: IT Services','Date: October 3','Subject: E-mail migration'],t:`Dear colleagues,
On Saturday, October 11, we {1} all company e-mail accounts to a new system. The migration will begin at 8:00 A.M. and is expected to take about six hours.
During this time, you will not be able to send or receive messages. {2}. On Monday morning, you will be asked to create a new password the first time you log in.
If you {3} any problems after the migration, please contact the help desk. We appreciate your {4} while we complete this important upgrade.`}],
qs:[
{o:['moved','have moved','will move','were moving'],a:2,c:'ctx',x:['Passé : l\'e-mail date du 3 octobre, la migration est le 11.','Present perfect : pas encore fait.','Futur, cohérent avec la date.','Passé progressif : faux.'],r:'Compare la date du document et celle de l\'événement.',m:'3 oct. < 11 oct. → futur.'},
{o:['Messages sent to you during the migration will be delivered afterward','Our company was founded in 1995','Please print all your e-mails','The cafeteria will be closed on Saturday'],a:0,c:'ins',x:['Rassure sur les messages reçus pendant la coupure.','Hors sujet.','Consigne absurde.','Hors sujet.'],r:'Cohérence avec la phrase précédente.',m:'Coupure → que deviennent les messages ?'},
{o:['experience','experienced','experiencing','experiences'],a:0,c:'tense',x:['If + présent (you experience).','Passé : faux.','Pas de verbe conjugué.','-s : faux avec you.'],r:'If + présent pour une condition future.',m:'If + présent.'},
{o:['patient','patience','patiently','patients'],a:1,c:'wf',x:['Adjectif.','Nom.','Adverbe.','Malades.'],r:'Possessif + nom.',m:'Your + NOM.'}]},
{id:'m3-p6-2',d:[{k:'Annonce',h:['Now Hiring: Seasonal Staff'],t:`Blue Ridge Ski Resort is looking for energetic people to join our team for the winter season, which {1} from December 1 to March 31. Positions are available in ski rentals, food service, and guest services.
No previous experience is required, {2} applicants must be at least 18 years old. {3}.
To apply, visit our website and complete the online application. Interviews will be held {4} the first two weeks of November.`}],
qs:[
{o:['run','runs','running','ran'],a:1,c:'agree',x:['Pluriel : « the winter season » est singulier.','Singulier présent.','Pas de verbe conjugué.','Passé : la saison est à venir.'],r:'Le verbe de la relative s\'accorde avec l\'antécédent.',m:'Season RUNS.'},
{o:['but','so','or','because'],a:0,c:'conj',x:['Opposition : pas d\'expérience, mais un âge minimum.','Conséquence : faux.','Alternative : faux.','Cause : faux.'],r:'But = opposition.',m:'Pas de condition… MAIS une.'},
{o:['All employees receive a free season pass','The resort opened in 1987','Snow fell early last year','Skiing is a dangerous sport'],a:0,c:'ins',x:['Avantage, cohérent avec une offre d\'emploi.','Historique.','Hors sujet.','Hors sujet et dissuasif.'],r:'Cohérence avec le but (recruter).',m:'But du texte.'},
{o:['during','while','among','since'],a:0,c:'prep',x:['During + nom de période.','While + proposition.','Among : parmi.','Since : depuis.'],r:'During + nom.',m:'DURING + NOM.'}]},
{id:'m3-p6-3',d:[{k:'Lettre',h:['Dear Ms. Romero,'],t:`Thank you for your order of 200 custom notebooks. Unfortunately, the dark green cover material you selected is currently unavailable from our supplier. We {1} it to be back in stock in about three weeks.
{2}, we can produce your notebooks in navy blue or burgundy immediately, at no additional cost. {3}.
Please let us know your preference by replying to this letter. We apologize for the inconvenience and thank you for {4} Prestige Stationery.`}],
qs:[
{o:['expect','expected','expecting','are expected'],a:0,c:'voice',x:['Actif + objet « it ».','Passé : faux.','Pas de verbe conjugué.','Passif : il y a un objet.'],r:'Objet direct → actif.',m:'We expect it.'},
{o:['Alternatively','Therefore','Similarly','Previously'],a:0,c:'conn',x:['Autre option.','Conséquence.','Comparaison.','Passé.'],r:'Proposer une autre option.',m:'Alternative.'},
{o:['Samples of both colors are enclosed for your review','Our factory is located in Ohio','Green is a popular color','Notebooks are used by students'],a:0,c:'ins',x:['Aide à choisir entre les deux couleurs.','Hors sujet.','Contredit l\'indisponibilité.','Généralité.'],r:'Cohérence.',m:'Deux couleurs → échantillons.'},
{o:['choose','choosing','chose','chosen'],a:1,c:'inf',x:['Base après préposition : faux.','For + -ing.','Passé.','Participe.'],r:'Préposition + -ing.',m:'Thank you for + ING.'}]},
{id:'m3-p6-4',d:[{k:'Article',h:['City Library Launches Digital Lending'],t:`The Fairview Public Library now allows members to borrow e-books and audiobooks through a free mobile app. Since the service {1} last month, more than 4,000 residents have downloaded the app.
"Many of our members have busy schedules and cannot visit the library during opening hours," said library director Paul Kim. "{2}."
Members can borrow up to five titles at a time for a period of 21 days. Titles are returned {3} at the end of the loan period, so there are never late fees. The library plans to {4} its digital collection to 20,000 titles by next year.`}],
qs:[
{o:['launches','launched','has launched','will launch'],a:1,c:'ctx',x:['Présent : faux.','Prétérit : last month.','Present perfect : incompatible avec last month.','Futur : faux.'],r:'Repère passé précis → prétérit.',m:'Last month = prétérit.'},
{o:['This service lets them enjoy our collection from anywhere','We will close on weekends','Our building needs repairs','Printed books are no longer available'],a:0,c:'ins',x:['Suite logique de la citation.','Contredit l\'esprit du texte.','Hors sujet.','Non dit.'],r:'La citation se prolonge logiquement.',m:'Problème → solution.'},
{o:['automatic','automatically','automation','automate'],a:1,c:'wf',x:['Adjectif.','Adverbe + verbe passif.','Nom.','Verbe.'],r:'Adverbe modifiant le verbe.',m:'Comment ? -LY.'},
{o:['expand','expansion','expanding','expanded'],a:0,c:'inf',x:['Plan to + base.','Nom.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Plan to + base.',m:'Plan TO.'}]}
],
p7:[
{id:'m3-p7-01',d:[{k:'Avis',h:['ATTENTION SHOPPERS'],t:`The north entrance of Westgate Mall will be closed from Monday, May 5, through Friday, May 9, for floor repairs. Please use the south or east entrances during this time. The parking garage elevator will continue to operate normally.`}],
qs:[
{q:'Why will the north entrance be closed?',o:['For repair work','For a special event','Because of a holiday','Because of a security problem'],a:0,c:'p7detail',x:['Floor repairs.','Non mentionné.','Non mentionné.','Non mentionné.'],r:'Paraphrase.',m:'Repairs = repair work.'},
{q:'What will remain available?',o:['The parking garage elevator','The north entrance','The food court','Free parking'],a:0,c:'p7detail',x:['« Continue to operate normally ».','Fermée.','Non mentionné.','Non mentionné.'],r:'Détail.',m:'Normally = disponible.'}]},
{id:'m3-p7-02',d:[{k:'SMS',h:['Kate Morris, Ben Lowe'],t:`**Kate Morris (11:20 A.M.)** Ben, the caterer just called. They can\'t deliver the lunch for the workshop until 12:45.
**Ben Lowe (11:22 A.M.)** The break is scheduled for 12:15.
**Kate Morris (11:23 A.M.)** I know. Could you ask the speaker to continue until 12:45?
**Ben Lowe (11:24 A.M.)** I\'ll see what I can do.`}],
qs:[
{q:'What problem does Ms. Morris mention?',o:['A delivery will be late','A speaker is sick','The workshop is canceled','The caterer has closed'],a:0,c:'p7detail',x:['Livraison à 12 h 45 au lieu de 12 h 15.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Can\'t deliver until = en retard.'},
{q:'At 11:24 A.M., what does Mr. Lowe mean when he writes, "I\'ll see what I can do"?',o:['He will try to change the schedule','He will cancel the lunch','He will call the caterer','He disagrees with Ms. Morris'],a:0,c:'p7intent',x:['Il va essayer de prolonger la session.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Réponse à la demande précédente.',m:'Ligne d\'avant.'}]},
{id:'m3-p7-03',d:[{k:'Étiquette',h:['PureLeaf Hand Cream'],t:`Apply a small amount to clean, dry hands as often as needed. For external use only. Avoid contact with eyes. Store below 25°C. Not tested on animals. 100% recyclable packaging.`}],
qs:[
{q:'What is indicated about the product?',o:['Its container can be recycled','It should be kept in a freezer','It must be used once a day','It contains animal products'],a:0,c:'p7detail',x:['Recyclable packaging.','Below 25°C, pas congélateur.','As often as needed.','Non indiqué.'],r:'Paraphrase.',m:'Packaging = container.'},
{q:'Where would this text most likely appear?',o:['On a product package','In a job advertisement','In a restaurant menu','In a train schedule'],a:0,c:'p7aud',x:['Mode d\'emploi d\'un produit.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Type de document.',m:'Type, titre, question.'}]},
{id:'m3-p7-04',d:[{k:'Reçu',h:['Lakeside Café – Order #118'],t:`2 Cappuccino ........ $8.00
1 Blueberry muffin ... $3.50
1 Turkey sandwich .... $7.25
Loyalty reward ....... –$3.50
Total ................ $15.25
Thank you! Collect 10 stamps and get a free pastry.`}],
qs:[
{q:'What item was free?',o:['The muffin','A cappuccino','The sandwich','Nothing'],a:0,c:'p7infer',x:['La réduction (3,50 $) correspond au prix du muffin.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Une réduction a été appliquée.'],r:'Croise les montants.',m:'Même montant = même article.'},
{q:'How can customers get a free pastry?',o:['By collecting stamps','By ordering online','By spending $15','By visiting on weekends'],a:0,c:'p7detail',x:['10 stamps.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Stamps.'}]},
{id:'m3-p7-05',d:[{k:'E-mail',h:['To: Carlos Mendes','From: Rachel Park','Subject: Training session'],t:`Hi Carlos,
Thanks for agreeing to lead next Tuesday\'s training session on our new customer database. [1] About 15 people from the sales and support teams have signed up. [2]
Room 3B has a projector, but you\'ll need to bring your own laptop. [3] If you\'d like printed handouts, please send me the file by Friday so I can have copies made. [4]
Rachel`}],
qs:[
{q:'What is the purpose of the e-mail?',o:['To give information about a training session','To invite Mr. Mendes to apply for a job','To cancel a meeting','To request a new database'],a:0,c:'p7main',x:['Détails sur la formation.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Idée principale.',m:'Début.'},
{q:'What is Mr. Mendes asked to do?',o:['Bring a laptop','Book a room','Register participants','Print handouts himself'],a:0,c:'p7req',x:['« You\'ll need to bring your own laptop ».','Déjà réservée.','Déjà inscrits.','Rachel s\'en occupe.'],r:'Demande / consigne.',m:'Need to = demande.'},
{fixed:true,q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The room has seats for up to 20, so there is space for a few more."',o:['[1]','[2]','[3]','[4]'],a:1,x:['Avant le nombre d\'inscrits.','Juste après « about 15 people have signed up ».','Parle du matériel.','Parle des documents.'],c:'ins',r:'La phrase compare la capacité et le nombre d\'inscrits.',m:'Les chiffres se suivent.'}]},
{id:'m3-p7-06',d:[{k:'Article',h:['Downtown Market Turns 50'],t:`The Riverside Farmers Market celebrated its 50th anniversary on Saturday. Founded by a group of six local farmers in 1976, the market now hosts more than 80 vendors selling produce, baked goods, and crafts every weekend from April to November.
Market manager Ana Ruiz said attendance has doubled over the past ten years. "People want to know where their food comes from," she said. To mark the anniversary, the market will add a Wednesday evening session starting in June.`}],
qs:[
{q:'What is the article mainly about?',o:['A market\'s anniversary','A new farm','A cooking contest','The opening of a supermarket'],a:0,c:'p7main',x:['50 ans.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Idée principale.',m:'Titre.'},
{q:'Who started the market?',o:['A group of farmers','Ana Ruiz','The city council','A supermarket chain'],a:0,c:'p7detail',x:['Six local farmers.','Gérante actuelle.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Founded by.'},
{q:'What will change in June?',o:['The market will open on an additional day','The market will move','Prices will increase','Vendors will pay less'],a:0,c:'p7detail',x:['Session du mercredi soir.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Add a session = jour supplémentaire.'}]},
{id:'m3-p7-07',d:[{k:'Formulaire',h:['Carville Gym – Membership Freeze Request'],t:`Member name: Yusuf Demir
Membership type: Annual (Gold)
Freeze period requested: July 1 – August 31
Reason: Work assignment overseas
Note: Memberships may be frozen for a maximum of three months per year. A $10 processing fee applies. Members may not use any club facilities during the freeze period.`}],
qs:[
{q:'Why does Mr. Demir want to freeze his membership?',o:['He will be working abroad','He is injured','He is moving to another city permanently','He wants a cheaper plan'],a:0,c:'p7detail',x:['Overseas = à l\'étranger.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Overseas = abroad.'},
{q:'What is true about Mr. Demir\'s request?',o:['It is within the allowed time limit','It is longer than three months','It is free of charge','It allows him to use the pool'],a:0,c:'p7not',x:['Deux mois ≤ trois mois.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Frais de 10 $.','Aucun accès pendant le gel.'],r:'Vérifie chaque option.',m:'Une seule est prouvée.'},
{q:'What is suggested about the gym?',o:['It charges for administrative tasks','It is open 24 hours','It has locations overseas','It offers only annual plans'],a:0,c:'p7infer',x:['Processing fee.','Non indiqué.','Non indiqué.','Non indiqué.'],r:'Inférence prouvée.',m:'Fee = frais administratifs.'}]},
{id:'m3-p7-08',d:[{k:'Lettre',h:['Dear Mr. Vance,'],t:`On behalf of the Greenfield Business Association, I would like to thank you for speaking at our monthly luncheon on March 18. Your talk on online marketing for small businesses was extremely well received; in fact, several members have asked whether you offer consulting services.
With your permission, we would like to post a video recording of your presentation on our members-only website. Please let me know by April 1 whether this would be acceptable.
We have also enclosed a small gift as a token of our appreciation.
Sincerely,
Linda Cho, President`}],
qs:[
{q:'Why did Ms. Cho write the letter?',o:['To thank a speaker','To invite a speaker','To cancel an event','To request a payment'],a:0,c:'p7main',x:['Remerciement.','L\'intervention a eu lieu.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'But.',m:'I would like to thank.'},
{q:'What does Ms. Cho request?',o:['Permission to share a video','A copy of Mr. Vance\'s slides','A consulting contract','A new date for the talk'],a:0,c:'p7req',x:['Poster la vidéo avec permission.','Rien dans le texte ne permet d\'affirmer cela.','Ce sont des membres qui demandent.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Demande.',m:'With your permission.'},
{q:'What is suggested about Mr. Vance?',o:['He is knowledgeable about marketing','He is a member of the association','He lives in Greenfield','He gave his talk online'],a:0,c:'p7infer',x:['Conférence sur le marketing en ligne, très appréciée.','Non indiqué.','Non indiqué.','Luncheon : en personne.'],r:'Inférence prouvée.',m:'Une preuve.'},
{q:'What was included with the letter?',o:['A gift','A check','A video','A membership card'],a:0,c:'p7detail',x:['Small gift.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Enclosed.',m:'Enclosed = joint.'}]},
{id:'m3-p7-09',d:[{k:'Chat (3 personnes)',h:['Team chat – Office move'],t:`**Grace Liu (2:00 P.M.)** The movers confirmed they\'ll arrive at 8 A.M. on Saturday.
**Omar Haddad (2:02 P.M.)** Great. Have all the boxes been labeled?
**Grace Liu (2:03 P.M.)** Most of them. The IT equipment still needs labels.
**Sara Kent (2:05 P.M.)** I\'ll handle that tomorrow morning. I know where everything goes in the new server room.
**Omar Haddad (2:06 P.M.)** Perfect. And who has the keys to the new building?
**Sara Kent (2:07 P.M.)** The landlord is dropping them off on Friday.`}],
qs:[
{q:'What are the writers mainly discussing?',o:['Preparations for moving offices','Hiring new IT staff','Buying new computers','Renting a storage unit'],a:0,c:'p7main',x:['Déménagement.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Idée principale.',m:'Début.'},
{q:'What will Ms. Kent do tomorrow?',o:['Label IT equipment','Meet the movers','Pick up keys','Pay the landlord'],a:0,c:'p7req',x:['« I\'ll handle that ».','Samedi.','Le propriétaire les dépose.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Associe la personne et l\'action.',m:'I\'ll = action future.'},
{q:'At 2:05 P.M., why does Ms. Kent write, "I know where everything goes in the new server room"?',o:['To explain why she is suited for the task','To complain about the movers','To ask for help','To report a problem'],a:0,c:'p7intent',x:['Justifie qu\'elle s\'en occupe.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Intention.',m:'Pourquoi le dit-elle ?'},
{q:'When will the keys be delivered?',o:['On Friday','On Saturday','Tomorrow morning','At 8 A.M.'],a:0,c:'p7detail',x:['Friday.','Déménagement.','Étiquettes.','Arrivée des déménageurs.'],r:'Piège de dates.',m:'Qui fait quoi quand ?'}]},
{id:'m3-p7-10',d:[{k:'Page web',h:['Harbor City Aquarium – Plan Your Visit'],t:`Hours: Daily 9:00 A.M.–6:00 P.M. (until 9:00 P.M. on Fridays in July and August)
Tickets: Adults $28, Children (3–12) $18, Children under 3 free. Members enter free.
Tickets purchased online are $3 cheaper and guarantee entry at your chosen time. Same-day tickets at the entrance are subject to availability.
The feeding show takes place at 11:00 A.M. and 3:00 P.M. in the Ocean Hall. Strollers are welcome, but large bags must be left in lockers ($2).`}],
qs:[
{q:'What is an advantage of buying tickets online?',o:['A lower price','Free parking','Entry to a special show','A free locker'],a:0,c:'p7detail',x:['$3 cheaper.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Cheaper = lower price.'},
{q:'How much would two adults and a 2-year-old child pay at the entrance?',o:['$56','$74','$50','$84'],a:0,c:'p7detail',x:['2 × 28 = 56 ; enfant de 2 ans gratuit.','Avec un ticket enfant 3-12 : faux.','Prix en ligne : faux (à l\'entrée).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Lis les tranches d\'âge.',m:'Under 3 = free.'},
{q:'What is NOT allowed in the aquarium?',o:['Large bags','Strollers','Children under 3','Members'],a:0,c:'p7not',x:['Doivent aller au casier.','Welcome.','Gratuits.','Gratuits.'],r:'Lecture attentive.',m:'Must be left = pas admis.'},
{q:'When is the aquarium open late?',o:['On some Fridays in summer','Every Friday','On weekends','Every day in July'],a:0,c:'p7detail',x:['Vendredis de juillet-août.','Seulement l\'été.','Rien dans le texte ne permet d\'affirmer cela.','Seulement le vendredi.'],r:'Précision des conditions.',m:'Friday + July/August.'}]},
{id:'m3-p7-11',d:[
{k:'Annonce',h:['Brightway Language Center – Business English Courses'],t:`Level 1 (Beginner): Mon & Wed, 6–8 P.M. – $320
Level 2 (Intermediate): Tue & Thu, 6–8 P.M. – $360
Level 3 (Advanced): Saturdays, 9 A.M.–1 P.M. – $400
All courses last eight weeks and start on September 8. A free placement test is required for new students. Companies enrolling three or more employees receive 10% off.`},
{k:'E-mail',h:['To: info@brightwaylanguage.com','From: Helen Fischer, HR Manager, Orbis Logistics','Date: August 20'],t:`Hello,
We would like to enroll four of our employees in your business English courses. They work until 6:30 P.M. on weekdays, so evening classes would not be possible. Their level is quite high, as they already write reports in English.
Could you tell me how to arrange the placement tests?
Helen Fischer`}],
qs:[
{q:'What is required for new students?',o:['A placement test','A company letter','A deposit','An interview'],a:0,c:'p7detail',x:['Free placement test is required.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Required.'},
{q:'Which course will Orbis employees most likely take?',o:['Level 3','Level 1','Level 2','None of the courses'],a:0,c:'p7multi',x:['Samedi matin + niveau élevé.','Soir.','Soir.','Le niveau 3 convient.'],r:'Croise contraintes et offre.',m:'Deux preuves.'},
{q:'How much will Orbis Logistics most likely pay per employee?',o:['$360','$400','$320','$440'],a:0,c:'p7multi',x:['400 $ − 10 % = 360 $ (4 employés ≥ 3).','Sans remise.','Niveau 1.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Croise prix et remise.',m:'Calcul croisé.'},
{q:'What does Ms. Fischer ask about?',o:['How to organize assessments','The course start date','Payment methods','Class sizes'],a:0,c:'p7detail',x:['Placement tests.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Tests = assessments.'},
{q:'How long are the courses?',o:['Eight weeks','Two hours','Four hours','Ten weeks'],a:0,c:'p7detail',x:['Last eight weeks.','Durée d\'une séance du soir.','Séance du samedi.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Piège de chiffres.',m:'Course ≠ class.'}]},
{id:'m3-p7-12',d:[
{k:'Avis',h:['Notice to Residents – Elm Tower'],t:`Window cleaning for Elm Tower is scheduled for the week of June 9. Floors 1–5: Monday. Floors 6–10: Tuesday. Floors 11–15: Wednesday. Please close your blinds and remove items from window sills on your scheduled day. If rain prevents the work, the schedule will move forward by one day.`},
{k:'E-mail',h:['To: Elm Tower Management','From: Raj Patel, Apt. 1207','Date: June 10'],t:`Hello,
It rained heavily all day yesterday, so I assume the window cleaning schedule has changed. I work from home and have important video calls on Thursday morning. Could you tell me roughly what time the cleaners will reach the 12th floor?
Raj Patel`}],
qs:[
{q:'What are residents asked to do?',o:['Clear their window sills','Leave their apartments','Open their windows','Pay a cleaning fee'],a:0,c:'p7req',x:['Remove items from window sills.','Rien dans le texte ne permet d\'affirmer cela.','Fermer les stores.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Consigne.',m:'Please = demande.'},
{q:'On what day was Mr. Patel\'s floor originally scheduled?',o:['Wednesday','Monday','Tuesday','Thursday'],a:0,c:'p7multi',x:['12e étage = étages 11-15 = mercredi.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Nouvelle date.'],r:'Croise son appartement et le planning.',m:'1207 = 12e étage.'},
{q:'Why does Mr. Patel think the schedule has changed?',o:['Because it rained','Because of a holiday','Because the cleaners were sick','Because of a letter'],a:0,c:'p7multi',x:['La pluie décale d\'un jour.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise la règle et l\'événement.',m:'Pluie → décalage.'},
{q:'On what day will Mr. Patel\'s windows most likely be cleaned?',o:['Thursday','Wednesday','Friday','Tuesday'],a:0,c:'p7multi',x:['Mercredi + 1 jour = jeudi.','Date initiale.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Applique la règle de décalage.',m:'Moved forward by one day.'},
{q:'What does Mr. Patel want to know?',o:['The approximate time of the cleaning','The cost of the cleaning','Whether he must leave','Who the cleaners are'],a:0,c:'p7detail',x:['Roughly what time.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Roughly = approximate.'}]},
{id:'m3-p7-13',d:[
{k:'Offre d\'emploi',h:['Sterling Hotels – Revenue Analyst (Chicago)'],t:`Sterling Hotels seeks a revenue analyst to set room prices for its six Chicago properties. Requirements: a degree in finance, economics, or a related field; two years of experience in pricing or data analysis; advanced spreadsheet skills. Experience in the hotel industry is preferred. Apply by October 10.`},
{k:'E-mail',h:['To: careers@sterlinghotels.com','From: Mei Chen','Date: October 6'],t:`Dear Hiring Team,
I am applying for the revenue analyst position. I hold a master\'s degree in economics and have spent three years as a pricing analyst for a national airline, where I adjusted ticket prices based on demand. I use spreadsheet software daily for complex forecasting models.
Although I have not worked in hotels, I believe airline and hotel pricing face very similar challenges.
Sincerely,
Mei Chen`},
{k:'E-mail',h:['To: Mei Chen','From: Tom Becker, Sterling Hotels','Date: October 14'],t:`Dear Ms. Chen,
Thank you for your application. We would like to invite you to a video interview on October 20 at 3:00 P.M. Chicago time. Our director of revenue, Ms. Alvarez, who also started her career in the airline industry, will conduct the interview.
Tom Becker`}],
qs:[
{q:'What is the main responsibility of the position?',o:['Setting room prices','Managing hotel staff','Booking airline tickets','Designing websites'],a:0,c:'p7main',x:['Set room prices.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Idée principale.',m:'Paraphrase.'},
{q:'Which preferred qualification does Ms. Chen lack?',o:['Hotel industry experience','A relevant degree','Spreadsheet skills','Pricing experience'],a:0,c:'p7multi',x:['Elle n\'a pas travaillé dans l\'hôtellerie.','Elle a un master.','Quotidien.','Trois ans.'],r:'Croise préférences et profil.',m:'Preferred + « have not worked in hotels ».'},
{q:'How does Ms. Chen meet the experience requirement?',o:['She has three years of pricing experience','She worked in a hotel for two years','She studied finance','She manages a team'],a:0,c:'p7multi',x:['3 ans ≥ 2 ans.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Économie.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise exigence et expérience.',m:'Deux preuves.'},
{q:'What is suggested about Ms. Alvarez?',o:['She has a background similar to Ms. Chen\'s','She works in human resources','She will travel to meet Ms. Chen','She wrote the job posting'],a:0,c:'p7multi',x:['Elle a aussi commencé dans l\'aérien.','Directrice revenue.','Vidéo.','Non indiqué.'],r:'Croise les e-mails 2 et 3.',m:'Airline + airline.'},
{q:'Was Ms. Chen\'s application received on time?',o:['Yes, before the deadline','No, after the deadline','Yes, on the deadline','It is not possible to know'],a:0,c:'p7multi',x:['6 oct. < 10 oct.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Les dates permettent de répondre.'],r:'Compare les dates.',m:'Date + date.'}]},
{id:'m3-p7-14',d:[
{k:'Bon de commande',h:['Greenline Office Plants – Order #9921','Customer: Duval Architects','Delivery date: March 4'],t:`6 × Snake plant (large) – $45 each
4 × Peace lily (medium) – $30 each
1 × Monthly care service (12 months) – $55/month
Subtotal (plants): $390`},
{k:'E-mail',h:['To: service@greenlineplants.com','From: Nadia Duval','Date: March 6'],t:`Hello,
The plants were delivered on schedule and look wonderful. However, one of the peace lilies arrived with several broken leaves. Could you replace it during your first care visit? Also, our office will be closed from March 24 to 28 for renovations, so please don\'t schedule a visit that week.
Nadia Duval`},
{k:'E-mail',h:['To: Nadia Duval','From: Greenline Office Plants','Date: March 7'],t:`Dear Ms. Duval,
We apologize for the damaged plant. Your first care visit will be on March 18, and our technician will bring a replacement peace lily at no charge. Future visits will take place on the third Tuesday of each month, so the renovation week will not be affected.`}],
qs:[
{q:'How much did the snake plants cost in total?',o:['$270','$120','$390','$45'],a:0,c:'p7detail',x:['6 × 45 = 270 $.','Peace lilies.','Total des plantes.','Prix unitaire.'],r:'Calcul.',m:'Quantité × prix.'},
{q:'What problem does Ms. Duval report?',o:['A plant was damaged','The delivery was late','The wrong plants were sent','She was overcharged'],a:0,c:'p7detail',x:['Broken leaves.','On schedule.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Broken = damaged.'},
{q:'What will happen on March 18?',o:['A replacement plant will be brought','The office will close','The plants will be delivered','The contract will end'],a:0,c:'p7multi',x:['Première visite + remplacement.','24-28 mars.','4 mars.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise demande et réponse.',m:'Visite = remplacement.'},
{q:'Why will the renovation week not be a problem?',o:['Visits are scheduled on a different week','The renovation was canceled','The technician has a key','Plants do not need care in March'],a:0,c:'p7multi',x:['Troisième mardi du mois (mi-mois), pas la semaine du 24.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise dates de visite et fermeture.',m:'Dates qui ne se chevauchent pas.'},
{q:'What is indicated about the care service?',o:['It lasts one year','It is free','It started on March 4','It costs $45 per month'],a:0,c:'p7detail',x:['12 months.','55 $/mois.','Première visite le 18.','55 $.'],r:'Détail.',m:'12 months = one year.'}]},
{id:'m3-p7-15',d:[
{k:'Article',h:['Port Ellis Ferry Adds Electric Boats'],t:`Port Ellis Ferries will replace two of its diesel boats with electric models this spring. The new boats, built by Nordvik Marine, can carry 150 passengers and recharge in 20 minutes at the main terminal. The company says the change will cut fuel costs by about 40 percent. The first electric boat will enter service on April 15 on the Port Ellis–Clover Island route.`},
{k:'Horaire',h:['Port Ellis–Clover Island Ferry – Spring Schedule (from April 15)'],t:`Departs Port Ellis: 7:00, 9:00, 11:00, 13:00, 15:00, 17:00
Departs Clover Island: 8:00, 10:00, 12:00, 14:00, 16:00, 18:00
* Departures marked in green are operated by the new electric boat: 9:00, 13:00, 17:00 from Port Ellis.`},
{k:'E-mail',h:['To: Leo','From: Amy','Date: April 10'],t:`Hi Leo,
I\'ve booked us on the ferry to Clover Island for April 20. I chose a departure on the new electric boat in the early afternoon so we can have lunch at the terminal first. We\'ll come back on the last boat of the day.
Amy`}],
qs:[
{q:'What is one benefit of the new boats mentioned in the article?',o:['Lower fuel costs','More seats','Faster crossings','Cheaper tickets'],a:0,c:'p7detail',x:['Cut fuel costs.','150 passagers, pas comparé.','Non mentionné.','Non mentionné.'],r:'Détail.',m:'Cut = lower.'},
{q:'Who built the new boats?',o:['Nordvik Marine','Port Ellis Ferries','Clover Island','The city'],a:0,c:'p7detail',x:['Built by Nordvik Marine.','Exploitant.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Built by.'},
{q:'At what time will Amy and Leo most likely leave Port Ellis?',o:['13:00','11:00','15:00','9:00'],a:0,c:'p7multi',x:['Départ électrique en début d\'après-midi.','Pas électrique.','Pas électrique.','Matin.'],r:'Croise l\'e-mail et l\'horaire.',m:'Électrique + après-midi.'},
{q:'At what time will they most likely return from Clover Island?',o:['18:00','17:00','16:00','14:00'],a:0,c:'p7multi',x:['Dernier départ de Clover Island.','Départ de Port Ellis.','Pas le dernier.','Pas le dernier.'],r:'Bon sens de trajet.',m:'Last boat = 18:00.'},
{q:'What is suggested about April 20?',o:['The electric boat will be in service','The ferry will be closed','It is the first day of service','Tickets are free'],a:0,c:'p7infer',x:['Service à partir du 15 avril.','Rien dans le texte ne permet d\'affirmer cela.','Premier jour = 15 avril.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Compare les dates.',m:'20 > 15.'}]}
]});
