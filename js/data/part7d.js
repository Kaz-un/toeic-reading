/* Part 7 – banque supplémentaire (lot D) : documents simples originaux */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.p7.push(
{id:'p7-37',d:[{k:'Messagerie',h:['Text message chain'],t:`**Ben Ashford (11:05 A.M.)**: My car's in the shop until Thursday. Any chance you could drive me to the Hillcrest site visit tomorrow?
**Nadia Rahman (11:07 A.M.)**: Sure. I'm leaving the office at 8:15. Can you be in the lobby by then?
**Ben Ashford (11:08 A.M.)**: Easily. I'll bring the floor plans.
**Nadia Rahman (11:09 A.M.)**: Great. See you there.`}],
qs:[
{q:'Why does Mr. Ashford need a ride?',o:["His car is being repaired","He does not have a driver's license","The site is not accessible by bus","He will be carrying heavy equipment"],a:0,c:'p7detail',x:["« My car's in the shop » = au garage, en réparation.","Rien n'indique qu'il n'a pas de permis.","Les bus ne sont pas mentionnés.","Il apporte des plans, pas du matériel lourd."],r:"Expression idiomatique : in the shop = au garage.",m:"Car in the shop = en réparation."},
{q:'At 11:08 A.M., what does Mr. Ashford mean when he writes, "Easily"?',o:["He can be in the lobby on time without difficulty","He thinks the site visit will be simple","He will find the floor plans quickly","He can drive himself"],a:0,c:'p7intent',x:["Réponse à « Can you be in the lobby by then? ».","Il ne commente pas la visite.","Les plans sont mentionnés après.","Sa voiture est au garage."],r:"Intention : réponse à la question qui précède.",m:"Can you…? → Easily = oui sans problème."}]},
{id:'p7-38',d:[{k:'Facture',h:['Brightline Print Shop – Invoice #4412','Customer: Calloway Law Firm','Date: March 3'],t:`500 business cards (two-sided) ... $85.00
200 letterhead sheets ... $64.00
Rush service (48 hours) ... $30.00
**Total: $179.00**
Payment due by March 17. Orders are held for 30 days; uncollected orders will be recycled.`}],
qs:[
{q:'What is indicated about the order?',o:["It was completed faster than usual","It included envelopes","It was paid on March 3","It will be mailed to the customer"],a:0,c:'p7infer',x:["Rush service (48 h) = délai accéléré.","Pas d'enveloppes.","Paiement dû le 17 mars.","Les commandes doivent être retirées (held)."],r:"Inférence : rush = plus rapide que la normale.",m:"RUSH = urgent."},
{q:'What will happen if the order is not picked up within 30 days?',o:["It will be recycled","It will be mailed","A fee will be charged","It will be stored for another month"],a:0,c:'p7detail',x:["« Uncollected orders will be recycled ».","Non mentionné.","Non mentionné.","Non mentionné."],r:"Détail : dernière phrase.",m:"Uncollected → recycled."}]},
{id:'p7-39',d:[{k:'Avis',h:['Atlas Fitness Club – Pool Closure'],t:`The indoor pool will be closed from Monday, February 3, to Sunday, February 16, for resurfacing and the installation of a new filtration system.
During this period, members may use the pool at our Westgate location at no extra charge by showing their membership card. Group swimming classes will resume on February 17.
We apologize for the inconvenience.`}],
qs:[
{q:'Why will the pool be closed?',o:["For improvements to the facility","For a swimming competition","Because of low attendance","Because of staff training"],a:0,c:'p7detail',x:["Nouveau revêtement + filtration = travaux d'amélioration.","Non mentionné.","Non mentionné.","Non mentionné."],r:"Paraphrase : resurfacing / installation = improvements.",m:"Travaux = improvements."},
{q:'What can members do during the closure?',o:["Swim at another branch","Receive a partial refund","Take classes online","Use the pool on weekends"],a:0,c:'p7detail',x:["Piscine de Westgate gratuitement.","Non mentionné.","Non mentionné.","Fermée tous les jours de la période."],r:"Paraphrase : Westgate location = another branch.",m:"Location = branch."}]},
{id:'p7-40',d:[{k:'Publicité',h:['Lingua Bridge Language School'],t:`Need English, Spanish, or Mandarin for work? Our evening courses are designed for busy professionals. Classes meet twice a week in groups of no more than eight students, and all instructors are native speakers with business experience.
New this fall: online classes for students who cannot attend in person. Enroll before August 31 and receive a free placement test (normally $40).`}],
qs:[
{q:'Who is the advertisement intended for?',o:["Working people","University professors","Tour guides","Children"],a:0,c:'p7aud',x:["« Busy professionals » / « for work ».","Non mentionné.","Non mentionné.","Non mentionné."],r:"Public visé : cherche les mots qui décrivent le lecteur.",m:"Professionals = working people."},
{q:'What is new this fall?',o:["Classes taken over the Internet","Larger class sizes","A Mandarin course","Weekend classes"],a:0,c:'p7detail',x:["Online classes = par Internet.","Groupes de 8 maximum, pas plus grands.","Le mandarin existe déjà.","Non mentionné."],r:"Paraphrase : online = over the Internet.",m:"NEW = online."}]},
{id:'p7-41',d:[{k:'Bon de réduction',h:['Harvest Table Grocery – Coupon'],t:`$10 OFF any purchase of $60 or more
Valid at all Harvest Table locations from October 1 to October 31.
Cannot be combined with other offers. Not valid on gift cards, alcohol, or pharmacy items.
Limit one coupon per customer per visit.`}],
qs:[
{q:'What is required to use the coupon?',o:["Spending a minimum amount","Buying a gift card","Shopping online","Having a membership card"],a:0,c:'p7detail',x:["Achat de 60 $ minimum.","Les cartes cadeaux sont exclues.","Non mentionné.","Non mentionné."],r:"Condition : « of $60 or more ».",m:"$60 or more = minimum."},
{q:'What is NOT stated about the coupon?',o:["It can be used at only one store","It expires at the end of October","It cannot be used with other discounts","Only one can be used per visit"],a:0,c:'p7not',x:["Faux : valable dans tous les magasins → bonne réponse.","Vrai.","Vrai.","Vrai."],r:"NOT stated : l'option contredite ou absente.",m:"All locations ≠ one store."}]},
{id:'p7-42',d:[{k:'E-mail',h:['To: Product Design Team','From: Olivia Grant','Subject: Room change for Thursday'],t:`Hi all,
Please note that Thursday's design review has been moved from Conference Room A to the training room on the fourth floor. Conference Room A is needed for a client visit.
The time has not changed (2:00 P.M.). The training room has a larger screen, so please bring your prototypes on a laptop rather than printing them.
Olivia`}],
qs:[
{q:'Why was the meeting location changed?',o:["The original room is needed for visitors","The training room is closer","The original room is under repair","More people will attend"],a:0,c:'p7detail',x:["Salle A pour la visite d'un client.","Non mentionné.","Non mentionné.","Non mentionné."],r:"Détail : la raison suit le changement.",m:"Client visit → visitors."},
{q:'What are team members asked to do?',o:["Show their work digitally","Arrive earlier than planned","Print copies of their prototypes","Reserve the training room"],a:0,c:'p7req',x:["Présenter sur un ordinateur portable.","L'heure ne change pas.","C'est l'inverse.","Déjà réservée."],r:"Demande : « please bring… rather than printing ».",m:"Laptop = digital."}]},
{id:'p7-43',d:[{k:'Étiquette',h:['Peace Lily – Care Instructions'],t:`Light: Bright, indirect light. Avoid direct afternoon sun, which can burn the leaves.
Water: Once a week, or when the top 2 cm of soil feels dry. Drooping leaves are a sign that the plant needs water.
Temperature: 18–27°C. Keep away from cold drafts and heaters.
Note: This plant is toxic to cats and dogs if eaten.`}],
qs:[
{q:'According to the label, what does it mean when the leaves droop?',o:["The plant needs water","The plant gets too much sun","The room is too cold","The plant needs a larger pot"],a:0,c:'p7detail',x:["« Drooping leaves are a sign that the plant needs water ».","Le soleil brûle les feuilles (autre symptôme).","Non mentionné.","Non mentionné."],r:"Détail précis.",m:"Droop → water."},
{q:'What warning is given on the label?',o:["The plant can harm pets","The plant needs daily watering","The plant should be kept outdoors","The plant must be kept in direct sun"],a:0,c:'p7detail',x:["Toxique pour chats et chiens.","Une fois par semaine.","Non mentionné.","Lumière indirecte."],r:"Paraphrase : toxic to cats and dogs = can harm pets.",m:"Cats and dogs = pets."}]},
{id:'p7-44',d:[{k:'Formulaire',h:['Grandview Hotel – Lost Property Report'],t:`Guest name: Felix Brandt     Room: 512     Departure date: June 9
Item description: Black leather wallet containing a driver's license and two credit cards
Where last seen: Hotel restaurant, breakfast, June 9
Contact: felix.brandt@mailbox.de / +49 151 555 0198
Preferred return method: Courier to home address in Germany (guest will pay shipping costs)`}],
qs:[
{q:'Where did Mr. Brandt most likely lose his wallet?',o:["In the restaurant","In his room","At the airport","In a taxi"],a:0,c:'p7infer',x:["« Where last seen: Hotel restaurant ».","Non indiqué.","Non mentionné.","Non mentionné."],r:"Inférence : last seen = probablement perdu là.",m:"Last seen → restaurant."},
{q:'What is suggested about Mr. Brandt?',o:["He has already left the hotel","He works for the hotel","He will return to pick up the wallet","He lost his passport"],a:0,c:'p7infer',x:["Date de départ le 9 juin + retour par coursier en Allemagne.","Il est client.","Il préfère un coursier.","Il s'agit d'un portefeuille."],r:"Croise départ + mode de retour.",m:"Courier to Germany → déjà parti."}]}
);
TOEIC.p7.push(
{id:'p7-45',d:[{k:'Article',h:['Port Ellison Ferry Terminal Reopens'],t:`After 18 months of renovation, the Port Ellison ferry terminal reopened to passengers on Monday. The upgraded building features a larger waiting area, self-service ticket machines, and a café run by a local bakery.
The renovation was funded jointly by the regional government and Coastal Ferries, which operates routes to four islands. Passenger numbers have grown by 30 percent over the past five years, and the old terminal could no longer handle peak summer traffic.
Coastal Ferries also announced that it will add an evening departure to Marlow Island starting in June.`}],
qs:[
{q:'What is the article mainly about?',o:["The reopening of a transportation facility","The launch of a new ferry company","The closing of a bakery","A decline in tourism"],a:0,c:'p7main',x:["Réouverture du terminal.","Coastal Ferries existe déjà.","La boulangerie gère un café, elle ne ferme pas.","Hausse de 30 %."],r:"Idée principale : titre.",m:"Reopens = réouverture."},
{q:'Why was the terminal renovated?',o:["It was too small for the number of passengers","It was damaged in a storm","It did not meet safety standards","It was too far from the town center"],a:0,c:'p7detail',x:["Ne pouvait plus gérer le trafic estival.","Non mentionné.","Non mentionné.","Non mentionné."],r:"Paraphrase : could no longer handle traffic = too small.",m:"Trop de passagers → trop petit."},
{q:'What will happen in June?',o:["A new evening service will begin","The terminal will close again","Ticket prices will increase","The café will open"],a:0,c:'p7detail',x:["Départ du soir vers Marlow Island.","Non.","Non mentionné.","Le café est déjà ouvert."],r:"Détail daté.",m:"June → evening departure."}]},
{id:'p7-46',d:[{k:'Lettre',h:['Westbury Community Theater','Dear Season Ticket Holder,'],t:`Thank you for your continued support of the Westbury Community Theater. [1] We are writing to let you know about an important change to our upcoming season.
Due to the illness of our lead actor, the March production of The Lighthouse Keeper has been postponed until September. [2] Your season ticket will automatically be valid for the new date.
If you are unable to attend in September, you may exchange your ticket for any other performance this season or request a credit for next season. [3] Simply call our box office at 555-0170. [4]
We appreciate your understanding.`}],
qs:[
{q:'Why was the letter written?',o:["To inform ticket holders of a schedule change","To advertise a new season","To request donations","To announce a new lead actor"],a:0,c:'p7main',x:["Report de la pièce de mars à septembre.","Non.","Non.","Il n'y a pas de remplaçant annoncé."],r:"Objectif : « We are writing to let you know about… ».",m:"Change = changement de calendrier."},
{q:'What option is NOT offered to ticket holders?',o:["A cash refund","Attending in September","Exchanging the ticket for another show","A credit for next season"],a:0,c:'p7not',x:["Aucun remboursement en argent n'est proposé : bonne réponse.","Proposé (automatique).","Proposé.","Proposé."],r:"NOT : élimine les options mentionnées.",m:"Refund absent."},
{fixed:true,q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "He is recovering well and is expected to return to the stage this summer."',o:["[1]","[2]","[3]","[4]"],a:1,x:["« He » n'a pas encore d'antécédent.","Juste après la mention de la maladie de l'acteur principal.","On parle des options de billets.","On parle du numéro de téléphone."],c:'ins',r:"« He » renvoie à « our lead actor ».",m:"HE → l'acteur, juste après."}]},
{id:'p7-47',d:[{k:'Mémo',h:['To: All Sales Staff','From: Regional Director','Date: April 2','Subject: Expense reports'],t:`Effective immediately, all expense reports must be submitted through the new online system rather than on paper. Receipts should be photographed and uploaded with each report.
Reports must be submitted within 15 days of the end of each trip. Reports received after this deadline will be processed with the following month's payroll, which may delay reimbursement.
A short video tutorial on using the system is available on the intranet.`}],
qs:[
{q:'What is the purpose of the memo?',o:["To announce a new procedure","To introduce a new director","To reduce travel budgets","To schedule a training session"],a:0,c:'p7main',x:["Nouveau système en ligne pour les notes de frais.","Non.","Non mentionné.","Il y a une vidéo, pas une session."],r:"Objectif : première phrase.",m:"Effective immediately = nouvelle règle."},
{q:'What happens if a report is submitted late?',o:["Payment may take longer","It will be rejected","The employee must pay a fee","The manager must approve it"],a:0,c:'p7detail',x:["Traitée le mois suivant → remboursement retardé.","Non : elle est traitée plus tard.","Non mentionné.","Non mentionné."],r:"Paraphrase : delay reimbursement = payment takes longer.",m:"Late → delay."},
{q:'What is available on the intranet?',o:["A video explaining the system","A list of approved hotels","Paper expense forms","The payroll calendar"],a:0,c:'p7detail',x:["Tutoriel vidéo.","Non.","Le papier est supprimé.","Non."],r:"Détail : dernière phrase.",m:"Tutorial = video."}]},
{id:'p7-48',d:[{k:'Page web',h:['Rentwell Equipment – Rental Terms'],t:`**Rental periods:** Equipment may be rented by the day, week, or month. Weekly rentals are charged at the price of four days; monthly rentals at the price of three weeks.
**Deposit:** A refundable deposit equal to 20% of the equipment's value is required at pickup.
**Late returns:** Equipment returned after the agreed time will be charged an additional full day.
**Delivery:** Available within 25 km for $45 each way.`}],
qs:[
{q:'What is indicated about weekly rentals?',o:["They cost less than seven daily rentals","They require no deposit","They include free delivery","They are only for large equipment"],a:0,c:'p7infer',x:["Payées 4 jours pour 7 : moins cher.","Une caution est toujours exigée.","La livraison coûte 45 $.","Non mentionné."],r:"Inférence chiffrée : 4 jours payés pour 7.",m:"7 jours au prix de 4."},
{q:'How much is a round-trip delivery within 25 km?',o:["$90","$45","$25","$20"],a:0,c:'p7infer',x:["45 $ par trajet × 2 = 90 $.","Un seul trajet.","Distance, pas prix.","Pourcentage de caution."],r:"Each way = par trajet ; aller-retour = ×2.",m:"Each way × 2."},
{q:'What happens if equipment is returned late?',o:["An extra day is charged","The deposit is not returned","A fine of 20% is added","Delivery becomes free"],a:0,c:'p7detail',x:["« Charged an additional full day ».","Non mentionné.","20 % concerne la caution.","Non."],r:"Détail précis.",m:"Late → +1 day."}]},
{id:'p7-49',d:[{k:'E-mail',h:['To: Jun Watanabe','From: Clara Moss, Northgate Conference Center','Subject: Your booking'],t:`Dear Mr. Watanabe,
Thank you for choosing Northgate for your company's sales conference on November 6–7. I have reserved our Lakeview Hall, which seats 150 people theater-style, as you requested.
You mentioned that some attendees may need overnight accommodation. Our partner hotel, the Northgate Inn, is a five-minute walk away and is offering your group a 15% discount if rooms are booked by October 15.
Could you please confirm the number of attendees by October 20 so that we can arrange catering?
Best regards,
Clara Moss, Events Coordinator`}],
qs:[
{q:'What has Ms. Moss done?',o:["Reserved a room for an event","Booked hotel rooms for attendees","Ordered catering","Changed the date of a conference"],a:0,c:'p7detail',x:["Lakeview Hall réservé.","Elle informe d'une réduction ; les chambres ne sont pas réservées.","Le traiteur dépend du nombre confirmé.","Non."],r:"Action passée : « I have reserved ».",m:"Reserved = déjà fait."},
{q:'What is suggested about the Northgate Inn?',o:["It is close to the conference center","It is owned by Mr. Watanabe's company","It has 150 rooms","It offers free meals"],a:0,c:'p7infer',x:["À cinq minutes à pied.","Non.","150 = places de la salle.","Non mentionné."],r:"Paraphrase : a five-minute walk away = close.",m:"5 min à pied = proche."},
{q:'What does Ms. Moss ask Mr. Watanabe to do?',o:["Provide a final number of participants","Pay a deposit","Book hotel rooms by October 20","Visit the conference center"],a:0,c:'p7req',x:["Confirmer le nombre de participants.","Non mentionné.","La date pour l'hôtel est le 15 octobre et ce n'est pas une demande de Ms. Moss.","Non."],r:"Demande : « Could you please confirm… ».",m:"Confirm the number."}]},
{id:'p7-50',d:[{k:'Programme',h:['Greenway Business Forum – Day 2 Agenda (Saturday)'],t:`9:00 – 9:45   Keynote: "The Future of Retail" – Lucia Ferrante, CEO, ShopSphere
10:00 – 11:00  Panel: Financing Small Businesses (Room B)
11:15 – 12:15  Workshop: Writing a Business Plan (Room C – limited to 25 participants; sign up at the registration desk)
12:15 – 1:30   Networking lunch (Main Hall)
1:30 – 2:30   Panel: Exporting to New Markets (Room B)
Note: The 3:00 P.M. session on social media marketing has been canceled.`}],
qs:[
{q:'Who most likely is Ms. Ferrante?',o:["The head of a company","A workshop instructor","An event organizer","A bank representative"],a:0,c:'p7aud',x:["CEO de ShopSphere.","Elle donne la conférence d'ouverture.","Non mentionné.","Non mentionné."],r:"Paraphrase : CEO = head of a company.",m:"CEO = dirigeante."},
{q:'What is indicated about the business plan workshop?',o:["Participants must register in advance","It takes place in Room B","It lasts two hours","It is held during lunch"],a:0,c:'p7detail',x:["Limité à 25 ; inscription au bureau d'accueil.","Salle C.","Une heure.","Avant le déjeuner."],r:"Détail entre parenthèses.",m:"Sign up = s'inscrire."},
{q:'What session will NOT take place?',o:["One about social media","One about exporting","One about financing","The keynote speech"],a:0,c:'p7detail',x:["Annulée.","Maintenue.","Maintenue.","Maintenue."],r:"Note finale : canceled.",m:"Canceled = social media."}]},
{id:'p7-51',d:[{k:'Avis en ligne',h:['Review: Sora Noodle House ★★★★☆','Posted by Amira H.'],t:`I visited Sora Noodle House with three coworkers for a business lunch last Tuesday. The ramen was excellent, especially the spicy miso, and portions were generous. Prices are reasonable for the downtown area.
The only drawback was the wait: even with a reservation, we waited 20 minutes for a table. The staff apologized and gave us free green tea, which was a nice touch.
I would recommend arriving before noon to avoid the lunch rush.`}],
qs:[
{q:'Why did Amira visit the restaurant?',o:["For a work-related meal","To celebrate a birthday","To meet a friend","To apply for a job"],a:0,c:'p7detail',x:["Business lunch avec des collègues.","Non.","Collègues, pas un ami.","Non."],r:"Paraphrase : business lunch = work-related meal.",m:"Business lunch."},
{q:'What did Amira dislike?',o:["Waiting for a table","The size of the portions","The prices","The staff's attitude"],a:0,c:'p7detail',x:["Seul inconvénient : l'attente.","Généreuses.","Raisonnables.","Le personnel s'est excusé et a offert du thé."],r:"Drawback = inconvénient.",m:"Drawback → wait."},
{q:'The word "touch" in paragraph 2 is closest in meaning to',o:["gesture","contact","feeling","sense"],a:0,c:'p7syn',x:["A nice touch = une attention, un geste.","Contact physique : faux.","Sensation : faux.","Sens (vue, ouïe) : faux."],r:"Expression : a nice touch = une belle attention.",m:"Nice touch = nice gesture."}]},
{id:'p7-52',d:[{k:'Discussion en ligne',h:['Online chat discussion'],t:`**Rita Gomez (3:10 P.M.)**: The printer on the third floor is jammed again.
**Owen Clarke (3:11 P.M.)**: That's the third time this week. I'll call the repair company.
**Rita Gomez (3:12 P.M.)**: I need to print the contracts for the 4 o'clock meeting.
**Owen Clarke (3:13 P.M.)**: Use the one in the mailroom. It's slower, but it works.
**Rita Gomez (3:14 P.M.)**: Thanks. By the way, maybe it's time to replace the third-floor printer?
**Owen Clarke (3:15 P.M.)**: You read my mind. I'll bring it up with the manager.`}],
qs:[
{q:'What problem does Ms. Gomez mention?',o:["A machine is not working","A meeting has been canceled","Contracts are missing","The mailroom is closed"],a:0,c:'p7detail',x:["L'imprimante est bloquée.","Non.","Non.","Non."],r:"Paraphrase : jammed = not working.",m:"Jammed = en panne."},
{q:'What does Mr. Clarke suggest?',o:["Using a different printer","Postponing the meeting","Sending the contracts by e-mail","Buying paper"],a:0,c:'p7req',x:["L'imprimante du courrier.","Non.","Non.","Non."],r:"Suggestion : « Use the one in the mailroom ».",m:"The one = another printer."},
{q:'At 3:15 P.M., what does Mr. Clarke mean when he writes, "You read my mind"?',o:["He was thinking the same thing","He has already bought a printer","He disagrees with Ms. Gomez","He did not understand Ms. Gomez"],a:0,c:'p7intent',x:["Il pensait déjà à remplacer l'imprimante.","Il va en parler au manager.","C'est l'inverse.","Non."],r:"Expression idiomatique.",m:"You read my mind = je pensais pareil."}]},
{id:'p7-53',d:[{k:'Invitation',h:['You are invited!'],t:`Talvik Engineering is celebrating 25 years in business, and we would like you to join us.
Date: Friday, September 26
Time: 6:00 P.M. – 9:00 P.M.
Place: The Glasshouse, 80 Canal Street
Enjoy dinner, live music, and a short presentation on the company's history by founder Erik Talvik.
Please reply by September 12 to events@talvikeng.com. Guests are welcome; please indicate the number of people in your party.`}],
qs:[
{q:'What is the purpose of the event?',o:["To mark a company anniversary","To open a new office","To launch a product","To welcome new employees"],a:0,c:'p7main',x:["25 ans d'activité.","Non.","Non.","Non."],r:"Objectif : première phrase.",m:"25 years = anniversaire."},
{q:'What will Mr. Talvik do at the event?',o:["Talk about the company's past","Perform music","Serve dinner","Present awards"],a:0,c:'p7detail',x:["Présentation sur l'histoire de l'entreprise.","Musique live, pas par lui.","Non.","Non."],r:"Paraphrase : history = past.",m:"History = past."},
{q:'What are invitees asked to do?',o:["Say how many people will attend","Bring a gift","Arrive before 6 P.M.","Pay for their guests"],a:0,c:'p7req',x:["« Indicate the number of people in your party ».","Non.","Non.","Non."],r:"Demande : dernière phrase.",m:"Number in your party."}]}
);
TOEIC.p7.push(
{id:'p7-54',d:[{k:'Offre d\'emploi',h:['Position: Customer Success Specialist – Velora Software (Remote)'],t:`Velora Software, a provider of scheduling tools for clinics and salons, is seeking a Customer Success Specialist to help new clients set up and use our platform.
**Responsibilities:** conduct online training sessions for new clients; answer support requests by e-mail and chat; collect client feedback and share it with the product team.
**Requirements:** at least two years of experience in customer support or account management; excellent written communication skills; fluency in English. Knowledge of Portuguese is a plus.
**Benefits:** fully remote position, flexible hours, and a yearly budget of $1,000 for professional development.
To apply, send your résumé and a short video introducing yourself to jobs@velora.io by July 15.`}],
qs:[
{q:'What does Velora Software make?',o:["Software for booking appointments","Equipment for salons","Medical devices","Translation tools"],a:0,c:'p7detail',x:["Scheduling tools = outils de prise de rendez-vous.","Ses clients sont des salons, mais elle vend du logiciel.","Ses clients sont des cliniques.","Non."],r:"Paraphrase : scheduling tools = booking software.",m:"Scheduling = rendez-vous."},
{q:'What is NOT listed as a responsibility of the position?',o:["Developing new product features","Training new clients","Responding to support requests","Gathering client opinions"],a:0,c:'p7not',x:["Le poste transmet les retours à l'équipe produit, il ne développe pas : bonne réponse.","Listé.","Listé.","Listé (collect feedback)."],r:"NOT : vérifie chaque option dans la liste.",m:"Share feedback ≠ develop."},
{q:'What is indicated about the position?',o:["It can be done from home","It requires Portuguese","It has fixed working hours","It is for recent graduates"],a:0,c:'p7infer',x:["Fully remote = télétravail complet.","Le portugais est un plus, pas une exigence.","Horaires flexibles.","Deux ans d'expérience requis."],r:"Attention : « a plus » ≠ « required ».",m:"Remote = à distance."},
{q:'What must applicants submit?',o:["A video","A list of references","A writing sample","A portfolio of designs"],a:0,c:'p7req',x:["Vidéo de présentation + CV.","Non.","Non.","Non."],r:"Demande : « To apply, send… ».",m:"Résumé + VIDEO."}]},
{id:'p7-55',d:[{k:'Article',h:['Textile Firm Turns to Recycled Fibers'],t:`MANCHESTER — Hartley Textiles, one of the oldest fabric manufacturers in northern England, announced this week that 40 percent of its products will be made from recycled fibers by 2028. [1]
The company has invested £6 million in new machinery that can break down used clothing and turn it into yarn. [2] Managing director Fiona Hartley said the move responds to growing demand from fashion brands that want to reduce their environmental impact.
"Our customers are asking for it, and we believe it is the right thing to do," she said. [3] The company, which employs 320 people, expects to hire about 30 additional technicians to operate the new equipment. [4]
Industry analysts note that recycled fibers currently cost more to produce than new ones, but prices are expected to fall as the technology improves.`}],
qs:[
{q:'What is the article mainly about?',o:["A company's plan to use more recycled materials","The closing of a textile factory","A new fashion brand","A decline in clothing sales"],a:0,c:'p7main',x:["40 % de fibres recyclées d'ici 2028.","Non : elle embauche.","Les marques sont ses clientes.","Non mentionné."],r:"Idée principale : titre + première phrase.",m:"Turns to recycled."},
{q:'Why did Hartley Textiles make the decision?',o:["Its customers want more sustainable products","Recycled fibers are cheaper","A law requires it","Its machinery was outdated"],a:0,c:'p7detail',x:["Demande des marques soucieuses de l'environnement.","Ils coûtent PLUS cher actuellement.","Non mentionné.","Non mentionné."],r:"Cherche la raison donnée (responds to…).",m:"Customers are asking for it."},
{q:'What is suggested about recycled fibers?',o:["They may become less expensive in the future","They are stronger than new fibers","They are produced only in England","They are no longer in demand"],a:0,c:'p7infer',x:["« Prices are expected to fall ».","Non mentionné.","Non mentionné.","C'est l'inverse."],r:"Inférence : expected to fall = moins chers plus tard.",m:"Prices fall = cheaper."},
{fixed:true,q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Recruitment will begin next month, with training provided on site."',o:["[1]","[2]","[3]","[4]"],a:3,x:["Aucune embauche n'est encore évoquée.","On parle des machines, pas du recrutement.","On est dans la citation.","Juste après l'annonce de 30 embauches de techniciens."],c:'ins',r:"La phrase « Recruitment… » suit l'annonce des embauches.",m:"Hire 30 → Recruitment."}]},
{id:'p7-56',d:[{k:'E-mail',h:['To: Dr. Samuel Okonkwo','From: Ingrid Sørensen, Nordic Health Journal','Subject: Your manuscript #NHJ-2291'],t:`Dear Dr. Okonkwo,
Thank you for submitting your article, "Sleep Patterns of Night-Shift Nurses," to the Nordic Health Journal. Our two reviewers found the research valuable and well designed.
Before we can accept the article for publication, however, the reviewers have requested some revisions. In particular, they ask that you shorten the introduction, add a table summarizing participant data, and clarify how sleep duration was measured. Their full comments are attached.
Please submit the revised version within six weeks. If you need more time, let me know as soon as possible. Once we receive your revisions, we expect to make a final decision within two weeks.
Kind regards,
Ingrid Sørensen, Managing Editor`}],
qs:[
{q:'Why was the e-mail sent?',o:["To request changes to an article","To reject a manuscript","To invite a reviewer","To announce a publication date"],a:0,c:'p7main',x:["Révisions demandées avant acceptation.","Non : les relecteurs l'apprécient.","Non.","Pas encore accepté."],r:"Objectif : demande principale.",m:"Revisions = changements."},
{q:'What are reviewers NOT asking Dr. Okonkwo to do?',o:["Increase the number of participants","Make the introduction shorter","Add a table","Explain a measurement method"],a:0,c:'p7not',x:["Jamais demandé : bonne réponse.","Demandé.","Demandé.","Demandé."],r:"NOT : élimine les demandes listées.",m:"Introuvable = réponse."},
{q:'The word "clarify" in paragraph 2 is closest in meaning to',o:["explain","clean","shorten","confirm"],a:0,c:'p7syn',x:["Clarify = expliquer plus clairement.","Clean : faux ami (clear).","Shorten : autre demande.","Confirm : confirmer ≠ expliquer."],r:"Synonyme en contexte.",m:"Clarify = rendre clair = explain."},
{q:'What is suggested about the deadline?',o:["It may be extended if necessary","It cannot be changed","It is two weeks away","It has already passed"],a:0,c:'p7infer',x:["« If you need more time, let me know ».","Faux.","Six semaines ; deux semaines = décision finale.","Non."],r:"Inférence : possibilité d'obtenir plus de temps.",m:"More time → extension."}]},
{id:'p7-57',d:[{k:'Discussion en ligne',h:['Online chat discussion'],t:`**Leah Morgan (9:30 A.M.)**: Good morning, everyone. The Sanford Hotel just confirmed our booking for the sales retreat on May 14–15.
**Victor Huang (9:31 A.M.)**: Great news. Did they agree to the group rate?
**Leah Morgan (9:32 A.M.)**: Yes, $129 per night instead of $165, as long as we book at least 20 rooms.
**Priya Nair (9:33 A.M.)**: We only have 18 people confirmed so far.
**Victor Huang (9:34 A.M.)**: The two new hires in Boston start on May 1. They could join us.
**Leah Morgan (9:35 A.M.)**: Perfect. Priya, could you check with their manager?
**Priya Nair (9:36 A.M.)**: I'll send her an e-mail right after this.
**Leah Morgan (9:37 A.M.)**: Thanks. I'll ask the hotel to hold the rooms until Friday.`}],
qs:[
{q:'What are the writers mainly discussing?',o:["Arrangements for a company event","Hiring new employees","Opening an office in Boston","Complaints about a hotel"],a:0,c:'p7main',x:["Réservation d'hôtel pour un séminaire commercial.","Les recrues sont un détail.","Non.","Non."],r:"Idée principale : premier message.",m:"Sales retreat = événement."},
{q:'What condition must be met to receive the group rate?',o:["A minimum number of rooms must be reserved","The stay must last three nights","Payment must be made in advance","The booking must be made online"],a:0,c:'p7detail',x:["Au moins 20 chambres.","Non.","Non.","Non."],r:"Condition : « as long as… ».",m:"At least 20 rooms."},
{q:'Why does Mr. Huang mention the new hires?',o:["To suggest a way to reach the required number","To complain about the budget","To announce that they will not attend","To propose a different hotel"],a:0,c:'p7intent',x:["18 + 2 = 20 chambres.","Non.","C'est l'inverse.","Non."],r:"Intention : relie au problème précédent (18 < 20).",m:"18 + 2 = 20."},
{q:'What will Ms. Nair most likely do next?',o:["Contact a manager","Call the hotel","Cancel the booking","Prepare a sales report"],a:0,c:'p7req',x:["E-mail au manager des recrues.","C'est Leah qui contacte l'hôtel.","Non.","Non."],r:"Suite : « I'll send her an e-mail ».",m:"E-mail to the manager."}]},
{id:'p7-58',d:[{k:'Lettre',h:['Office of Water Services – City of Danforth','Dear Customer,'],t:`Our records show that your water use for the billing period of August 1–31 was 42,000 liters, nearly three times your average monthly use over the past year. Such a sudden increase is often caused by a leak.
We recommend that you check your toilets, faucets, and outdoor taps for leaks. A simple test: turn off all water in your home and check whether the dial on your water meter continues to move.
If you find and repair a leak, you may be eligible for a one-time adjustment of up to 50 percent of the excess charges. To apply, submit a copy of the repair invoice with the enclosed form within 60 days of the bill date.
If you have any questions, please call our customer service line at 555-0123, Monday through Friday.`}],
qs:[
{q:'Why was the letter sent?',o:["To report unusually high water use","To announce a rate increase","To schedule a meter replacement","To request payment of an overdue bill"],a:0,c:'p7main',x:["Consommation trois fois supérieure à la moyenne.","Non.","Non.","Non."],r:"Objectif : premier paragraphe.",m:"Three times = inhabituel."},
{q:'What does the city suggest the customer do?',o:["Look for leaks","Replace the water meter","Reduce outdoor watering","Contact a plumber immediately"],a:0,c:'p7req',x:["Vérifier les fuites.","Non.","Non mentionné.","Non : un test simple d'abord."],r:"Recommandation : « We recommend that you check… ».",m:"Check for leaks."},
{q:'What is indicated about the adjustment?',o:["It covers part of the extra charges","It is available every year","It requires a visit by a city employee","It must be requested within 30 days"],a:0,c:'p7detail',x:["Jusqu'à 50 % des frais excédentaires.","One-time = une seule fois.","Non.","60 jours."],r:"Détail : vérifie les chiffres.",m:"Up to 50% = partie."},
{q:'The word "dial" in paragraph 2 is closest in meaning to',o:["indicator","telephone","button","pipe"],a:0,c:'p7syn',x:["Dial (cadran) = indicateur du compteur.","Dial a number : sens téléphonique, faux ici.","Bouton : faux.","Tuyau : faux."],r:"Synonyme selon le contexte (compteur).",m:"Cadran du compteur = indicator."}]},
{id:'p7-59',d:[{k:'Page web',h:['Pinecrest National Park – Visitor Information'],t:`**Entrance fees:** $25 per vehicle (valid for 7 days); $12 per person on foot or bicycle. Annual passes are available for $70.
**Camping:** Reservations are required for all campgrounds from May 15 to September 15. Outside this period, sites are available on a first-come, first-served basis.
**Wildlife:** Feeding animals is prohibited. Store all food in the metal lockers provided at each campsite.
**Visitor center:** Open daily 8 A.M.–6 P.M. in summer; 9 A.M.–4 P.M. the rest of the year. Rangers lead free guided walks every morning at 10 A.M. from June to August.`}],
qs:[
{q:'How long is a vehicle entrance fee valid?',o:["One week","One day","One month","One year"],a:0,c:'p7detail',x:["7 jours.","Non.","Non.","Pass annuel distinct."],r:"Détail.",m:"7 days = one week."},
{q:'What is indicated about camping in October?',o:["Reservations are not needed","Campgrounds are closed","It costs $70","It is limited to three nights"],a:0,c:'p7infer',x:["Hors période 15 mai–15 sept. : premier arrivé, premier servi.","Non mentionné.","70 $ = pass annuel.","Non mentionné."],r:"Inférence : octobre est hors de la période de réservation.",m:"First-come = sans réservation."},
{q:'What are visitors told to do with food?',o:["Keep it in a locker","Leave it in their vehicle","Give it to rangers","Eat it at the visitor center"],a:0,c:'p7detail',x:["Casiers métalliques.","Non.","Non.","Non."],r:"Paraphrase : store in lockers.",m:"Lockers."},
{q:'When are guided walks offered?',o:["On summer mornings","Every afternoon year-round","Only on weekends","In the evening"],a:0,c:'p7detail',x:["10 h, de juin à août.","Non.","Tous les jours.","Non."],r:"Détail : croise heure et mois.",m:"June–August, 10 A.M."}]},
{id:'p7-60',d:[{k:'Avis',h:['Notice to All Passengers – Bayline Railways'],t:`From Monday, March 3, to Friday, March 28, engineering work will take place on the track between Ashby and Coleford. During this period, trains will not run between these two stations after 9:00 P.M. on weekdays.
Replacement buses will operate between Ashby and Coleford, departing from the station forecourts every 30 minutes. The bus journey takes approximately 40 minutes, compared with 25 minutes by train. Tickets valid on trains will be accepted on replacement buses.
Weekend services will not be affected. For live travel updates, download the Bayline app or visit bayline.co.uk.`}],
qs:[
{q:'What is the purpose of the notice?',o:["To inform passengers of service changes","To announce a fare increase","To advertise a new app","To recruit bus drivers"],a:0,c:'p7main',x:["Travaux et bus de remplacement.","Non.","L'application est un détail.","Non."],r:"Objectif : premier paragraphe.",m:"Engineering work = changements."},
{q:'When will replacement buses operate?',o:["On weekday evenings","All day on weekends","Every morning","Only on March 3"],a:0,c:'p7infer',x:["Après 21 h en semaine.","Week-end non affecté.","Non.","Du 3 au 28 mars."],r:"Croise les informations de temps.",m:"Weekdays after 9 P.M."},
{q:'What is indicated about the bus journey?',o:["It takes longer than the train","It costs extra","It requires a separate ticket","It departs every 15 minutes"],a:0,c:'p7detail',x:["40 min contre 25.","Billets acceptés.","Billets de train acceptés.","Toutes les 30 minutes."],r:"Compare les durées.",m:"40 > 25."},
{q:'What is indicated about weekend services?',o:["They will run as usual","They will be replaced by buses","They will end at 9 P.M.","They will be free of charge"],a:0,c:'p7detail',x:["« Weekend services will not be affected ».","Les bus ne concernent que les soirs de semaine.","Seulement en semaine.","Non mentionné."],r:"Paraphrase : not affected = as usual.",m:"Not affected = normal."}]}
);
