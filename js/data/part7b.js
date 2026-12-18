/* Part 7 – documents simples, série 2 (nouveaux types de documents et de questions). Documents originaux. */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.p7.push(
{id:'p7-17',d:[{k:'Coupon',h:['GreenLeaf Garden Center'],t:`SPRING SAVINGS
Take $10 off any purchase of $50 or more.
Valid April 1–April 30 at all GreenLeaf locations. Cannot be combined with other offers. Not valid on gift cards or delivery fees. Limit one coupon per customer.`}],
qs:[
{q:'What is required to use the coupon?',o:['A minimum purchase amount','A store membership','Home delivery','A gift card'],a:0,c:'p7detail',x:['« Purchase of $50 or more ».','Non mentionné.','Les frais de livraison sont exclus.','Les cartes cadeaux sont exclues.'],r:'Repère la condition (of $50 or more).',m:'Condition = minimum.'},
{q:'Where would this coupon most likely be used?',o:['At a store selling plants','At a restaurant','At a bank','At a car dealership'],a:0,c:'p7aud',x:['Garden center = jardinerie.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Indice : le nom de l\'entreprise.',m:'Qui ? Où ?'}]},

{id:'p7-18',d:[{k:'Étiquette produit',h:['VitaBrew Cold Brew Coffee Concentrate'],t:`Directions: Mix one part concentrate with two parts cold water or milk. Stir and serve over ice.
Storage: Keep refrigerated after opening and use within 10 days.
Ingredients: Water, 100% Arabica coffee.
Made in Portland, Oregon. Questions? Visit vitabrew.com.`}],
qs:[
{q:'What is indicated about the product?',o:['It should be diluted before drinking','It contains sugar','It must be heated','It can be stored at room temperature after opening'],a:0,c:'p7detail',x:['Mélanger avec de l\'eau ou du lait = diluer.','Ingrédients : eau et café seulement.','Servir sur glace.','Réfrigérer après ouverture.'],r:'Paraphrase : mix with water = dilute.',m:'Paraphrase.'},
{q:'How long can the product be used after it is opened?',o:['Two days','Ten days','Two weeks','One month'],a:1,c:'p7detail',x:['« Two parts » = proportion, piège.','Within 10 days.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Piège de chiffres.',m:'À quoi se rapporte le chiffre ?'}]},

{id:'p7-19',d:[{k:'Billet',h:['NORTHERN RAIL – E-TICKET'],t:`Passenger: Amara Okafor
From: Leeds  To: Edinburgh
Date: Friday, 14 March  Departure: 09:12  Arrival: 12:20
Coach C, Seat 42 (window)
Fare type: Advance – valid only on the train shown. Changes permitted before departure for a £10 fee.`}],
qs:[
{q:'What is true about the ticket?',o:['It can be used on any train that day','It can be changed for a fee before departure','It includes a meal','It is for a return trip'],a:1,c:'p7not',x:['« Valid only on the train shown ».','Changes permitted … for a £10 fee.','Non mentionné.','Aller simple (From/To).'],r:'Vérifie chaque option dans le document.',m:'Une seule est prouvée.'},
{q:'How long is the journey?',o:['About two hours','About three hours','About four hours','Twelve hours'],a:1,c:'p7detail',x:['Rien dans le texte ne permet d\'affirmer cela.','09:12 → 12:20 ≈ 3 h.','Rien dans le texte ne permet d\'affirmer cela.','Heure d\'arrivée, pas durée.'],r:'Calcul simple à partir des horaires.',m:'Arrivée − départ.'}]},

{id:'p7-20',d:[{k:'Annonce',h:['Lost and Found'],t:`A black leather briefcase was found in Meeting Room 4 on the sixth floor after Tuesday\'s budget presentation. It contains several documents and a laptop charger. The owner may collect it from the security desk in the main lobby between 8:00 A.M. and 6:00 P.M. Please be ready to describe the contents.`}],
qs:[
{q:'Where would this notice most likely be posted?',o:['In an office building','In a train station','In a hotel room','In a library'],a:0,c:'p7aud',x:['Meeting room, budget presentation, security desk : immeuble de bureaux.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Combine plusieurs indices de lieu.',m:'Qui parle à qui, et où ?'},
{q:'What must the owner do to get the briefcase back?',o:['Show an ID card','Describe what is inside','Pay a fee','Fill out a form online'],a:1,c:'p7req',x:['Non mentionné.','« Be ready to describe the contents ».','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Repère la consigne finale.',m:'Demande en fin de document.'}]},

{id:'p7-21',d:[{k:'Chat en ligne (3 personnes)',h:['Team: Product Launch'],t:`**Leah Kim (9:02 A.M.)** The banners for the trade show arrived, but the logo is the old version.
**Marcus Hill (9:04 A.M.)** Can the printer fix them before Thursday?
**Leah Kim (9:05 A.M.)** They said it would take three business days.
**Daniel Ruiz (9:07 A.M.)** That won\'t work. What about the print shop on Bay Street? They did our brochures last year in one day.
**Marcus Hill (9:08 A.M.)** Good thinking. Leah, can you send them the new logo file?
**Leah Kim (9:09 A.M.)** I\'ll do it right now.`}],
qs:[
{q:'What problem is being discussed?',o:['Some printed materials contain an error','A trade show was canceled','A delivery was lost','A logo has not been designed yet'],a:0,c:'p7main',x:['Les banderoles ont l\'ancien logo.','Rien dans le texte ne permet d\'affirmer cela.','Les banderoles sont arrivées.','Le nouveau logo existe.'],r:'Paraphrase : old version = error.',m:'Début du chat = problème.'},
{q:'At 9:07 A.M., what does Mr. Ruiz mean when he writes, "That won\'t work"?',o:['The printer\'s timeline is too long','The new logo is not ready','He cannot attend the trade show','The banners are the wrong size'],a:0,c:'p7intent',x:['Trois jours ouvrés, c\'est trop tard pour jeudi.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Lis la ligne juste avant.',m:'Ligne d\'avant.'},
{q:'What will Ms. Kim most likely do next?',o:['Contact another print shop','Cancel the order','Go to the trade show','Design a new banner'],a:0,c:'p7req',x:['Envoyer le logo à l\'imprimerie de Bay Street.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Repère « I\'ll do it right now ».',m:'Suite probable = dernière consigne.'}]},

{id:'p7-22',d:[{k:'Page web',h:['Maple Grove Dental – New Patients'],t:`Welcome! We are currently accepting new patients of all ages. To schedule your first visit, call 555-0110 or use the online booking form.
Please bring a photo ID, your insurance card, and a list of any medications you take. If you have had X-rays taken in the past year, ask your previous dentist to send them to us before your appointment.
Your first visit will last about 90 minutes and includes an exam, a cleaning, and a consultation with one of our dentists. Evening appointments are available on Tuesdays and Thursdays.`}],
qs:[
{q:'For whom is the web page mainly intended?',o:['People who want to become patients','Dentists looking for jobs','Insurance companies','Current staff'],a:0,c:'p7aud',x:['Titre : New Patients.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Le titre indique le public.',m:'Titre = destinataire.'},
{q:'What are some patients asked to do before their appointment?',o:['Have previous X-rays sent','Pay a deposit','Fill out a survey','Arrive 30 minutes early'],a:0,c:'p7req',x:['Si radiographies récentes, les faire envoyer.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Non mentionné.'],r:'« Some » patients : condition (if).',m:'Condition = certains.'},
{q:'What is NOT mentioned as part of the first visit?',o:['A cleaning','An examination','A consultation','A whitening treatment'],a:3,c:'p7not',x:['Mentionné.','Mentionné (exam).','Mentionné.','Non mentionné.'],r:'NOT : élimine les 3 présents.',m:'3 coches.'},
{q:'When are late appointments offered?',o:['Every weekday','On two days a week','On weekends only','Only for children'],a:1,c:'p7detail',x:['Rien dans le texte ne permet d\'affirmer cela.','Mardi et jeudi.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Evening = late ; Tuesdays and Thursdays = two days.',m:'Paraphrase.'}]},

{id:'p7-23',d:[{k:'Compte rendu de réunion',h:['Minutes – Marketing Team Meeting, May 6'],t:`Attendees: J. Park (chair), L. Moreau, S. Iyer, T. Watts
1. Summer campaign: L. Moreau presented three slogan options. The team chose option B. Final artwork due May 20.
2. Budget: T. Watts reported that online ads are 8% over budget. The team agreed to reduce print advertising to compensate.
3. Trade fair: S. Iyer will confirm booth space for the Lyon fair by May 10.
Next meeting: May 13, 10:00 A.M.`}],
qs:[
{q:'Who led the meeting?',o:['J. Park','L. Moreau','S. Iyer','T. Watts'],a:0,c:'p7detail',x:['Chair = président de séance.','Présentation des slogans.','Salon.','Budget.'],r:'Chair = celui qui préside.',m:'Chair = mène la réunion.'},
{q:'What did the team decide to do about the budget?',o:['Spend less on print advertising','Increase the online budget','Cancel the summer campaign','Hire a new agency'],a:0,c:'p7detail',x:['« Reduce print advertising ».','Contraire.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase : reduce = spend less.',m:'Paraphrase.'},
{q:'What will Ms. Iyer most likely do by May 10?',o:['Reserve space at an event','Submit artwork','Present new slogans','Lead the next meeting'],a:0,c:'p7req',x:['Confirmer l\'emplacement au salon.','Due May 20, pas Iyer.','Moreau.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Associe la personne à sa tâche.',m:'Qui fait quoi ?'},
{q:'The word "compensate" in item 2 is closest in meaning to',o:['make up for the difference','pay employees','reward','calculate'],a:0,c:'p7syn',x:['Compenser le dépassement.','Sens « rémunérer » : faux ici.','Récompenser : faux.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Remplace et relis.',m:'Compenser = make up for.'}]},

{id:'p7-24',d:[{k:'Facture',h:['Fleetwood Office Cleaning – Invoice #2284','Bill to: Carver & Lane Law Firm','Service period: June 1–30'],t:`Regular cleaning (20 visits × $85) ........ $1,700
Window washing (one-time) ................... $240
Carpet shampoo – conference room ............ $180
Subtotal .................................... $2,120
Loyalty discount (5%) ....................... –$106
TOTAL DUE ................................... $2,014
Payment is due by July 15. A 2% late fee applies to overdue balances.`}],
qs:[
{q:'What kind of business is Carver & Lane?',o:['A law firm','A cleaning company','A carpet store','A window manufacturer'],a:0,c:'p7aud',x:['« Law Firm » dans « Bill to ».','C\'est Fleetwood.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Bill to = client.',m:'Bill to = le client.'},
{q:'Why did Carver & Lane receive a discount?',o:['It is a long-time customer','It paid early','It ordered extra services','It reported a problem'],a:0,c:'p7infer',x:['Loyalty discount = remise de fidélité.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Loyalty = fidélité.',m:'Loyalty = fidèle.'},
{q:'What service was provided only once?',o:['Regular cleaning','Window washing','Carpet shampoo for all offices','Trash removal'],a:1,c:'p7detail',x:['20 visites.','One-time.','Seulement la salle de conférence, et pas présenté comme service ponctuel unique.','Non mentionné.'],r:'One-time = une fois.',m:'Paraphrase.'}]},

{id:'p7-25',d:[{k:'Lettre',h:['Riverside Apartments – Management Office'],t:`Dear Resident,
As part of our ongoing improvements, the building\'s laundry room will be renovated from October 2 to October 16. [1] During this period, the washing machines and dryers will be unavailable.
To help residents during the renovation, we have arranged a discount at Bright Wash Laundromat, located across the street. [2] Simply show your resident card to receive 20 percent off.
When the laundry room reopens, it will feature new energy-efficient machines that can be paid for with a mobile app. [3] Coins will no longer be accepted.
We appreciate your patience. [4]
Sincerely,
Lena Ortiz, Property Manager`}],
qs:[
{q:'What is the purpose of the letter?',o:['To announce a temporary closure','To introduce a new manager','To increase the rent','To advertise a laundromat'],a:0,c:'p7main',x:['Fermeture pour travaux.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','La laverie est une solution, pas le but.'],r:'Idée principale ≠ détail.',m:'But = premier paragraphe.'},
{q:'What will change after the renovation?',o:['Payment method','Opening hours','Location of the room','Price of detergent'],a:0,c:'p7detail',x:['Application mobile, plus de pièces.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Coins → app.'},
{q:'How can residents receive a discount at Bright Wash?',o:['By showing a card','By using a coupon code','By paying with an app','By calling in advance'],a:0,c:'p7detail',x:['Show your resident card.','Rien dans le texte ne permet d\'affirmer cela.','L\'app concerne la future laverie.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Show = montrer.'},
{fixed:true,q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The app can be downloaded free of charge from the building\'s website."',o:['[1]','[2]','[3]','[4]'],a:2,c:'ins',x:['L\'app n\'est pas encore mentionnée.','Parle de la laverie voisine.','Juste après la mention de l\'application mobile.','Formule de politesse finale.'],r:'« The app » renvoie à « a mobile app ».',m:'Les petits mots pointent.'}]},

{id:'p7-26',d:[{k:'Article',h:['Startup Turns Coffee Waste Into Fuel'],t:`LONDON — Every day, cafés in this city throw away tons of used coffee grounds. For GreenGrind, a two-year-old startup, that waste is a valuable resource.
The company collects grounds from more than 300 cafés and converts them into compressed logs that burn longer and cleaner than wood. "Coffee grounds contain natural oils, which make them an excellent fuel," explained founder Priya Shah, a former chemical engineer.
GreenGrind\'s logs are now sold in 1,200 supermarkets across the country. The company recently received £4 million from investors and plans to open a second processing plant in Manchester next year. Ms. Shah also hopes to work with airports and office buildings, which produce large amounts of coffee waste.`}],
qs:[
{q:'What is the article mainly about?',o:['A company that recycles a common waste product','A new type of coffee','The rising price of wood','A chain of cafés in London'],a:0,c:'p7main',x:['Recyclage du marc de café.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Les cafés sont des fournisseurs.'],r:'Idée principale.',m:'Titre.'},
{q:'What is suggested about Ms. Shah?',o:['She has a technical background','She owns several cafés','She works at an airport','She founded GreenGrind ten years ago'],a:0,c:'p7infer',x:['Ancienne ingénieure chimiste.','Rien dans le texte ne permet d\'affirmer cela.','Projet futur.','Deux ans.'],r:'Former chemical engineer = technical background.',m:'Paraphrase.'},
{q:'What does GreenGrind plan to do next year?',o:['Open another facility','Sell coffee','Move to Manchester','Stop selling in supermarkets'],a:0,c:'p7detail',x:['Deuxième usine.','Rien dans le texte ne permet d\'affirmer cela.','Seconde usine, pas déménagement.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Plant = facility.',m:'Paraphrase.'},
{q:'The word "valuable" in paragraph 1, line 2, is closest in meaning to',o:['useful','expensive','fragile','rare'],a:0,c:'p7syn',x:['Une ressource précieuse = utile.','Sens « coûteux » : faux pour un déchet.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Remplace et relis.',m:'Valuable resource = useful.'}]},

{id:'p7-27',d:[{k:'E-mail',h:['To: All Tenants','From: Westgate Business Park Management','Subject: Parking permits'],t:`Dear Tenants,
Beginning July 1, all vehicles parked in the Westgate lots must display a valid 2027 parking permit. Permits can be picked up at the management office in Building A from June 15 onward.
Each company will receive permits based on the number of employees registered with us. Companies needing additional permits may purchase them for $40 each.
Vehicles without a valid permit after July 1 may be towed at the owner\'s expense.`}],
qs:[
{q:'Who is the e-mail intended for?',o:['Companies renting space in a business park','Visitors to a shopping mall','Parking attendants','Residents of an apartment building'],a:0,c:'p7aud',x:['Tenants d\'un business park, « each company ».','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Non : ce sont des entreprises.'],r:'Combine « tenants » et « each company ».',m:'Deux indices.'},
{q:'What will happen to vehicles without a permit?',o:['They may be removed','They will receive a warning','They must pay $40','They can park in Building A'],a:0,c:'p7detail',x:['Towed = enlevés.','Non mentionné.','Prix d\'un permis supplémentaire, piège.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Towed = removed.',m:'Paraphrase.'},
{q:'How is the number of free permits determined?',o:['By the number of registered employees','By the size of the office','By the company\'s rent','By the date of request'],a:0,c:'p7detail',x:['Based on the number of employees registered.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Based on = déterminé par.'}]},

{id:'p7-28',d:[{k:'Formulaire d\'enquête',h:['Seaside Hotel – Guest Survey'],t:`Name: Kenji Watanabe (optional)
Room: 512  Stay: Aug 3–6
Please rate (1 = poor, 5 = excellent):
Check-in speed: 5  Room cleanliness: 4  Breakfast: 2  Staff friendliness: 5
Comments: The view from my room was spectacular, and the front desk staff helped me book a boat tour at the last minute. However, the breakfast buffet ran out of several items by 8:30 A.M. on two mornings, and the coffee was cold.
Would you stay with us again? Yes`}],
qs:[
{q:'What aspect of the stay did Mr. Watanabe rate lowest?',o:['Breakfast','Check-in','Room cleanliness','Staff'],a:0,c:'p7detail',x:['Note 2.','5.','4.','5.'],r:'Lecture de tableau.',m:'Plus petite note.'},
{q:'What is suggested about Mr. Watanabe?',o:['He would return to the hotel','He complained to the manager','He stayed for a week','He did not like his room'],a:0,c:'p7infer',x:['Would you stay again? Yes.','Non mentionné.','3 nuits.','Vue spectaculaire.'],r:'Inférence prouvée.',m:'Une preuve.'},
{q:'What did the hotel staff help Mr. Watanabe with?',o:['Arranging an excursion','Changing rooms','Ordering room service','Getting a taxi'],a:0,c:'p7detail',x:['Boat tour = excursion.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase.',m:'Tour = excursion.'}]},

{id:'p7-29',d:[{k:'Offre d\'emploi',h:['Part-Time Library Assistant – Oakdale Public Library'],t:`Oakdale Public Library is hiring a part-time library assistant (20 hours per week). Duties include shelving books, helping visitors locate materials, and assisting with children\'s reading programs on Saturday mornings.
Applicants must be comfortable using computers and have strong communication skills. Previous library experience is helpful but not necessary. Students are encouraged to apply.
Send a résumé and a short letter explaining your interest to hiring@oakdalelibrary.org by September 5. Interviews will be held the week of September 15.`}],
qs:[
{q:'What is one duty of the position?',o:['Helping with programs for children','Ordering new books','Managing the library\'s budget','Repairing computers'],a:0,c:'p7detail',x:['« Assisting with children\'s reading programs ».','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Utiliser, pas réparer.'],r:'Paraphrase.',m:'Duties = tâches.'},
{q:'What is NOT a requirement for the job?',o:['Computer skills','Communication skills','Library experience','A résumé'],a:2,c:'p7not',x:['Requis.','Requis.','Helpful but not necessary.','Demandé.'],r:'Not necessary ≠ required.',m:'Helpful ≠ required.'},
{q:'What are applicants asked to send with their résumé?',o:['A letter of motivation','A list of references','A copy of their diploma','A photograph'],a:0,c:'p7req',x:['Short letter explaining your interest.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Demande en fin de document.',m:'Paraphrase.'},
{q:'When will interviews most likely start?',o:['In mid-September','On September 5','In August','In October'],a:0,c:'p7detail',x:['Semaine du 15 septembre.','Date limite.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Distingue date limite et entretiens.',m:'Deux dates.'}]},

{id:'p7-30',d:[{k:'SMS',h:['Victor Chen, Hana Ali'],t:`**Victor Chen (4:45 P.M.)** Hana, are you still at the office? I left the signed contract for Mr. Reyes on my desk.
**Hana Ali (4:47 P.M.)** I\'m here. Do you want me to scan it and e-mail it to him?
**Victor Chen (4:48 P.M.)** Yes, please. He needs it before his board meeting tomorrow morning.
**Hana Ali (4:55 P.M.)** Done. I copied you on the e-mail.
**Victor Chen (4:56 P.M.)** You\'re a lifesaver!`}],
qs:[
{q:'What does Ms. Ali offer to do?',o:['Send a document electronically','Deliver a contract in person','Attend a board meeting','Call Mr. Reyes'],a:0,c:'p7req',x:['Scan + e-mail.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Offre : « Do you want me to… ».',m:'Offre = do you want me to.'},
{q:'At 4:56 P.M., what does Mr. Chen mean when he writes, "You\'re a lifesaver"?',o:['He is grateful for Ms. Ali\'s help','He thinks Ms. Ali works in health care','He wants Ms. Ali to call him','He is worried about the contract'],a:0,c:'p7intent',x:['Remerciement chaleureux.','Sens littéral : faux.','Rien dans le texte ne permet d\'affirmer cela.','Non : le problème est réglé.'],r:'Expression idiomatique de gratitude.',m:'Ligne d\'avant = « Done ».'}]}
);
