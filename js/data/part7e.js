/* Part 7 – banque supplémentaire (lot E) : documents multiples originaux */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.p7.push(
{id:'p7-61',d:[
{k:'Programme',h:['Riverside Fitness Center – Group Classes (October)'],t:`Monday & Wednesday, 6:30 A.M. – Spin Cycle (instructor: Dana Lee)
Tuesday & Thursday, 12:15 P.M. – Lunchtime Yoga (instructor: Marco Bellini)
Tuesday & Thursday, 7:00 P.M. – Strength Training (instructor: Dana Lee)
Saturday, 9:00 A.M. – Aqua Fitness (instructor: Ruth Adeyemi)
All classes last 45 minutes and are free for Premium members. Basic members pay $8 per class. Classes with fewer than four participants may be canceled.`},
{k:'E-mail',h:['To: info@riversidefitness.com','From: Helen Cho','Date: October 8'],t:`Hello,
I am a Basic member and have been attending the lunchtime classes twice a week, which I really enjoy. However, my office is moving across town next month, and I will no longer be able to come at midday.
Could you tell me whether the same instructor teaches any evening classes? Also, would it be cheaper for me to upgrade to Premium? The Premium membership costs $50 a month, and I plan to keep attending two classes a week.
Thank you,
Helen Cho`}],
qs:[
{q:'What is indicated about the group classes?',o:["They may be canceled if attendance is low","They last one hour","They are only for Premium members","They take place every day"],a:0,c:'p7detail',x:["Moins de quatre participants → annulation possible.","45 minutes.","Les membres Basic paient 8 $.","Pas de cours le vendredi ni le dimanche."],r:"Détail : lis la note sous le programme.",m:"Fewer than four → canceled."},
{q:'Which class does Ms. Cho currently attend?',o:["Lunchtime Yoga","Spin Cycle","Strength Training","Aqua Fitness"],a:0,c:'p7multi',x:["Cours du midi deux fois par semaine.","Tôt le matin.","Le soir.","Le samedi."],r:"Croise « lunchtime classes twice a week » et le programme.",m:"Lunchtime = yoga."},
{q:'Why is Ms. Cho writing?',o:["Her work location will change","She wants to cancel her membership","She was charged incorrectly","An instructor is leaving"],a:0,c:'p7main',x:["Son bureau déménage.","Elle veut continuer.","Non mentionné.","Non mentionné."],r:"Objectif : la situation qui motive l'e-mail.",m:"Office moving."},
{q:'What will Ms. Cho most likely learn about Mr. Bellini?',o:["He does not teach evening classes","He teaches strength training","He teaches on Saturdays","He also teaches spin classes"],a:0,c:'p7multi',x:["Il n'enseigne que le yoga du midi selon le programme.","C'est Dana Lee.","C'est Ruth Adeyemi.","C'est Dana Lee."],r:"Croise la question de l'e-mail avec le programme.",m:"Bellini = midi seulement."},
{q:'Would upgrading to Premium save Ms. Cho money?',o:["Yes, because eight classes would cost $64 as a Basic member","No, because Premium costs more than classes","Yes, because Premium includes free parking","No, because she will stop attending"],a:0,c:'p7multi',x:["2 cours × ~4 semaines × 8 $ = 64 $ > 50 $.","Faux : 50 $ < 64 $.","Non mentionné.","Elle veut continuer deux fois par semaine."],r:"Calcul à partir des deux documents.",m:"8 × 8 = 64 > 50."}]},
{id:'p7-62',d:[
{k:'Article',h:['Harlow Bridge to Close for Repairs'],t:`The Harlow Bridge, which carries about 30,000 vehicles a day across the Dunmore River, will close to all traffic from June 2 to August 29 for structural repairs. Pedestrians and cyclists will still be able to use a temporary walkway on the north side of the bridge.
Drivers are advised to use the Elm Street Bridge, about 3 km to the east. City officials expect delays of up to 20 minutes during rush hour. Extra buses will run on Route 14, which crosses the river at Elm Street.`},
{k:'E-mail',h:['To: Warehouse team','From: Gareth Nolan','Date: May 28'],t:`Hi everyone,
As you may have read, the Harlow Bridge will be closed all summer. Since most of our deliveries to the north side of the city use that bridge, I am changing our schedule: starting next week, morning deliveries will leave the warehouse at 7:00 A.M. instead of 7:30.
Those of you who usually commute by car across the bridge might consider taking the bus, which should be faster than sitting in traffic. The company will reimburse bus fares for the duration of the closure.
Gareth`}],
qs:[
{q:'What is indicated about the Harlow Bridge?',o:["People on foot will still be able to cross it","It will close for one month","It is the city's only bridge","It will be replaced by a new bridge"],a:0,c:'p7detail',x:["Passerelle temporaire pour piétons et cyclistes.","Environ trois mois.","Il y a aussi Elm Street.","Il est réparé, pas remplacé."],r:"Détail : lis toutes les phrases du premier document.",m:"Pedestrians = on foot."},
{q:'Why is Mr. Nolan changing the delivery schedule?',o:["To allow for longer travel times","Because the warehouse is moving","Because of a new client","To reduce fuel costs"],a:0,c:'p7multi',x:["Retards prévus de 20 minutes (article) → départ plus tôt (e-mail).","Non.","Non.","Non."],r:"Croise la cause (article) et la décision (e-mail).",m:"Delays → leave earlier."},
{q:'How much earlier will morning deliveries leave?',o:["30 minutes","20 minutes","1 hour","3 hours"],a:0,c:'p7detail',x:["7 h 00 au lieu de 7 h 30.","20 min = retard prévu.","Non.","Non."],r:"Calcul simple.",m:"7:30 − 7:00."},
{q:'Which bus route will employees most likely use?',o:["Route 14","Route 3","Route 20","Route 2"],a:0,c:'p7multi',x:["Bus supplémentaires sur la ligne 14 (article).","« 3 km » est une distance.","« 20 minutes » est un retard.","« June 2 » est une date."],r:"Croise la recommandation (e-mail) et l'information (article).",m:"Extra buses = Route 14."},
{q:'What does the company offer employees?',o:["Payment of their bus fares","Free parking","A later start time","A company car"],a:0,c:'p7detail',x:["Remboursement des tickets de bus.","Non.","Non.","Non."],r:"Paraphrase : reimburse = pay back.",m:"Reimburse bus fares."}]},
{id:'p7-63',d:[
{k:'Mémo',h:['To: All department heads','From: Human Resources','Date: February 3','Subject: Employee survey results'],t:`Thank you for encouraging your teams to take part in the annual employee survey. This year, 82% of staff responded, up from 64% last year.
Key findings:
• 88% said they understand how their work contributes to company goals.
• 71% are satisfied with opportunities for professional development.
• Only 46% are satisfied with the current office layout, mainly because of noise in open-plan areas.
We will hold a meeting on February 17 to discuss possible actions. Please send any suggestions before then.`},
{k:'E-mail',h:['To: Human Resources','From: Simone Laurent, Head of Design','Date: February 10'],t:`Hello,
Thank you for sharing the survey results. The finding with the lowest score did not surprise me: my designers often tell me they find it hard to concentrate.
One suggestion: we could convert the unused storage room on the third floor into two small "quiet rooms" that anyone can book for focused work. I have attached a rough floor plan.
I will be traveling on the day of the meeting, but my deputy, Ken Ito, will attend in my place.
Simone Laurent`}],
qs:[
{q:'What is indicated about this year\'s survey?',o:["More employees took part than last year","It was shorter than last year's","It was conducted by an outside firm","Most employees were dissatisfied with training"],a:0,c:'p7detail',x:["82 % contre 64 %.","Non mentionné.","Non mentionné.","71 % satisfaits."],r:"Compare les chiffres.",m:"82 > 64."},
{q:'Which issue does Ms. Laurent address in her e-mail?',o:["Noise in the workplace","Professional development","Company goals","Salaries"],a:0,c:'p7multi',x:["Score le plus bas (46 %) = bruit / aménagement.","71 %.","88 %.","Non mentionné."],r:"Croise « lowest score » (e-mail) et les chiffres (mémo).",m:"Lowest = 46 % = noise."},
{q:'What does Ms. Laurent propose?',o:["Creating rooms for quiet work","Moving her team to another building","Hiring more designers","Buying new furniture"],a:0,c:'p7detail',x:["Transformer la réserve en « quiet rooms ».","Non.","Non.","Non."],r:"Détail : sa suggestion.",m:"Quiet rooms."},
{q:'What will Mr. Ito most likely do on February 17?',o:["Attend a meeting","Travel for work","Send a survey","Redesign the third floor"],a:0,c:'p7multi',x:["Il remplace Simone à la réunion du 17 février (date du mémo).","C'est Simone qui voyage.","Non.","Non."],r:"Croise la date (mémo) et le remplacement (e-mail).",m:"Feb 17 = meeting."},
{q:'What did Ms. Laurent include with her e-mail?',o:["A drawing of a space","The survey results","A list of designers","A travel schedule"],a:0,c:'p7detail',x:["« Rough floor plan » = plan approximatif.","Elle les a reçus.","Non.","Non."],r:"Paraphrase : floor plan = drawing of a space.",m:"Floor plan = drawing."}]},
{id:'p7-64',d:[
{k:'Annonce immobilière',h:['FOR RENT – 2-bedroom apartment, Linden Court'],t:`Bright second-floor apartment in a quiet building, 10 minutes' walk from Central Station. Two bedrooms, renovated kitchen, balcony facing the park. Laundry room in the basement.
Rent: €1,150/month, heating included. Electricity and Internet not included.
Available from March 1. Minimum lease: 12 months. Pets: small pets allowed with an additional deposit of €200. No smoking.
Contact: Linden Property Management, 555-0181, rentals@lindenpm.eu`},
{k:'E-mail',h:['To: rentals@lindenpm.eu','From: Tomasz Wójcik','Date: February 9'],t:`Hello,
I am interested in the two-bedroom apartment at Linden Court. My wife and I are relocating from Kraków for my new job, which starts on March 3, so the availability date is ideal.
We have a small dog that is very quiet. We would also prefer a six-month lease at first, as we are not yet sure which neighborhood we will settle in. Is that possible?
Could we arrange a video tour this week, since we are not yet in the city?
Best regards,
Tomasz Wójcik`}],
qs:[
{q:'What is included in the rent?',o:["Heating","Electricity","Internet access","Parking"],a:0,c:'p7detail',x:["Heating included.","Non inclus.","Non inclus.","Non mentionné."],r:"Détail : included / not included.",m:"Heating included."},
{q:'Why is Mr. Wójcik moving?',o:["He has a new job","He wants to live near a park","His current lease is ending","He is retiring"],a:0,c:'p7detail',x:["« Relocating for my new job ».","Le parc est un atout de l'appartement, pas sa raison.","Non mentionné.","Non."],r:"Détail : raison du déménagement.",m:"New job."},
{q:'What will Mr. Wójcik most likely have to pay because of his dog?',o:["An extra €200 deposit","A higher monthly rent","Nothing extra","A cleaning fee"],a:0,c:'p7multi',x:["Petits animaux : caution supplémentaire de 200 €.","Non mentionné.","Faux.","Non mentionné."],r:"Croise son chien (e-mail) et la règle (annonce).",m:"Pet → €200."},
{q:'Which of Mr. Wójcik\'s requests conflicts with the listing?',o:["The length of the lease","The move-in date","The video tour","The number of bedrooms"],a:0,c:'p7multi',x:["Il veut 6 mois ; minimum 12 mois.","Disponible le 1er mars, il commence le 3.","Non mentionné dans l'annonce.","Il cherche bien deux chambres."],r:"Croise demande et conditions.",m:"6 < 12."},
{q:'What does Mr. Wójcik ask to do?',o:["View the apartment remotely","Visit the apartment in person this week","Meet the landlord in Kraków","Pay a deposit online"],a:0,c:'p7req',x:["Visite vidéo (pas encore en ville).","Il n'est pas sur place.","Non.","Non."],r:"Demande : dernière question.",m:"Video tour = remotely."}]},
{id:'p7-65',d:[
{k:'Tarifs',h:['Tallyline Accounting Software – Annual Plans'],t:`**Starter** – $240/year: 1 user, invoicing, expense tracking
**Business** – $600/year: up to 5 users, everything in Starter plus payroll for up to 20 employees
**Enterprise** – $1,500/year: unlimited users, everything in Business plus payroll for unlimited employees and a dedicated account manager
All plans include free phone support. Nonprofit organizations receive a 25% discount on any plan.`},
{k:'E-mail',h:['To: sales@tallyline.com','From: Grace Mwangi, Hope Valley Animal Shelter','Date: January 14'],t:`Hello,
Hope Valley Animal Shelter is a registered nonprofit organization. We are looking for accounting software that three members of our office staff can use. We currently have 12 paid employees and process payroll every two weeks.
Based on your web site, I believe the second plan is the right choice for us. Could you confirm the price with our nonprofit discount and let me know how to submit proof of our status?
Thank you,
Grace Mwangi`}],
qs:[
{q:'What is offered with all plans?',o:["Telephone assistance","An account manager","Payroll services","Unlimited users"],a:0,c:'p7detail',x:["Free phone support.","Seulement Enterprise.","Pas Starter.","Seulement Enterprise."],r:"« All plans include… ».",m:"All = phone support."},
{q:'What is the purpose of the e-mail?',o:["To confirm the cost of a product","To complain about a service","To cancel a subscription","To request a demonstration"],a:0,c:'p7main',x:["Elle demande le prix avec réduction.","Non.","Non.","Non."],r:"Objectif : la demande.",m:"Confirm the price."},
{q:'Why is the Business plan suitable for the shelter?',o:["It covers its number of users and employees","It is the cheapest plan","It includes an account manager","It allows unlimited users"],a:0,c:'p7multi',x:["3 utilisateurs ≤ 5 ; 12 employés ≤ 20.","Le moins cher est Starter.","Seulement Enterprise.","Seulement Enterprise."],r:"Croise besoins et limites des formules.",m:"3 ≤ 5 ; 12 ≤ 20."},
{q:'How much will the shelter most likely pay per year?',o:["$450","$600","$180","$1,125"],a:0,c:'p7multi',x:["600 × 0,75 = 450 $.","Prix sans réduction.","Starter avec réduction.","Enterprise avec réduction."],r:"Formule + réduction de 25 %.",m:"600 − 25 %."},
{q:'What does Ms. Mwangi ask about?',o:["How to prove the shelter\'s status","How to train her staff","How to add more users","How to pay by check"],a:0,c:'p7detail',x:["« How to submit proof of our status ».","Non.","Non.","Non."],r:"Détail : deuxième demande.",m:"Proof of status."}]},
{id:'p7-66',d:[
{k:'Horaires',h:['Coastal Express – Weekday Timetable (Brighton → London Victoria)'],t:`Departs Brighton | Arrives London Victoria
06:45 | 07:50
07:15 | 08:25
07:40 | 08:45 (fast train, no stops)
08:10 | 09:25
Note: The 07:40 service requires a seat reservation (£3).`},
{k:'Messagerie',h:['Text message chain'],t:`**Amelia Ross (6:58 A.M.)**: Just missed my train! I'm on the platform now.
**Jonah Patel (7:00 A.M.)**: No worries. The client meeting in Victoria isn't until 9:00.
**Amelia Ross (7:01 A.M.)**: I could take the next one, but there's a faster train soon after that would still get me in earlier than the 08:10.
**Jonah Patel (7:02 A.M.)**: Take the fast one, then. The office will cover the reservation fee.
**Amelia Ross (7:03 A.M.)**: Thanks. I'll book it on the app now.`}],
qs:[
{q:'Which train did Ms. Ross most likely miss?',o:["The 06:45 train","The 07:15 train","The 07:40 train","The 08:10 train"],a:0,c:'p7multi',x:["À 6 h 58, le dernier train parti est celui de 6 h 45.","Il n'est pas encore parti.","Pas encore parti.","Pas encore parti."],r:"Croise l'heure du message et les horaires.",m:"6:58 → train de 6:45."},
{q:'What time will Ms. Ross most likely arrive in London?',o:["08:45","08:25","07:50","09:25"],a:0,c:'p7multi',x:["Train rapide de 7 h 40 → 8 h 45.","Train de 7 h 15, non choisi.","Train manqué.","Train de 8 h 10."],r:"Croise son choix (fast train) et l'horaire.",m:"Fast = 07:40 → 08:45."},
{q:'Why does Mr. Patel say, "No worries"?',o:["There is still enough time before the meeting","He will meet the client alone","The meeting has been canceled","He will drive Ms. Ross to London"],a:0,c:'p7intent',x:["Réunion à 9 h : il reste du temps.","Non.","Non.","Non."],r:"Intention : la phrase suivante explique.",m:"Meeting at 9 → pas de souci."},
{q:'What will the company pay for?',o:["A seat reservation","A taxi","A first-class ticket","Ms. Ross's breakfast"],a:0,c:'p7multi',x:["Frais de réservation (3 £) du train de 7 h 40.","Non.","Non.","Non."],r:"Croise « reservation fee » et la note des horaires.",m:"Reservation £3."},
{q:'What will Ms. Ross do next?',o:["Make a booking using an app","Call the client","Buy a ticket at the counter","Wait for Mr. Patel"],a:0,c:'p7req',x:["« I'll book it on the app now ».","Non.","Non.","Non."],r:"Suite : dernier message.",m:"Book on the app."}]}
);
TOEIC.p7.push(
{id:'p7-67',d:[
{k:'Page web',h:['Maple Grove Food Bank – Volunteer Opportunities'],t:`**Sorting team:** Sort and pack donated food. Tuesdays and Thursdays, 9 A.M.–12 P.M. No experience needed.
**Delivery drivers:** Deliver food boxes to elderly residents. Saturdays, 10 A.M.–2 P.M. Must have a valid driver's license and own vehicle; fuel costs are reimbursed.
**Office support:** Answer phones and update records. Mondays and Wednesdays, 1–5 P.M. Basic computer skills required.
All volunteers must attend a one-hour orientation, held on the first Monday of each month at 6 P.M.`},
{k:'Formulaire',h:['Volunteer Application Form'],t:`Name: Daniel Okafor
Availability: Weekends only
Skills: Fluent in English and French; experienced driver (clean record)
Vehicle: Yes
Preferred role: Delivery drivers
Submitted: March 18`},
{k:'E-mail',h:['To: Daniel Okafor','From: Lisa Moreno, Volunteer Coordinator','Date: March 20'],t:`Dear Mr. Okafor,
Thank you for applying to volunteer with us. Your profile is a great match for the role you selected. As you may have read, you will first need to attend our orientation session; the next one is in two weeks.
I also noticed that you speak French. Several of the residents on our delivery routes are more comfortable in French, so I will assign you to the Riverside route, where your language skills will be especially helpful.
Best regards,
Lisa Moreno`}],
qs:[
{q:'Which role requires a personal vehicle?',o:["Delivery drivers","Sorting team","Office support","All roles"],a:0,c:'p7detail',x:["« Own vehicle ».","Non.","Non.","Non."],r:"Détail : conditions de chaque rôle.",m:"Driver = vehicle."},
{q:'Why is Mr. Okafor a good match for his preferred role?',o:["He is available on weekends and has a car","He has computer skills","He can work on weekday mornings","He has experience sorting food"],a:0,c:'p7multi',x:["Livraisons le samedi + voiture + permis.","Rôle de bureau.","Il est disponible le week-end seulement.","Non mentionné."],r:"Croise formulaire et exigences du rôle.",m:"Saturday + car."},
{q:'When will Mr. Okafor most likely attend orientation?',o:["On a Monday evening","On a Saturday morning","On a Tuesday morning","On a Wednesday afternoon"],a:0,c:'p7multi',x:["Premier lundi du mois à 18 h.","C'est l'horaire des livraisons.","Tri.","Bureau."],r:"Croise e-mail (orientation) et page web (horaire).",m:"First Monday, 6 P.M."},
{q:'Why will Mr. Okafor be assigned to the Riverside route?',o:["He speaks a language some residents prefer","He lives in Riverside","It is the shortest route","He requested it"],a:0,c:'p7detail',x:["Résidents plus à l'aise en français.","Non mentionné.","Non mentionné.","Il a demandé le rôle, pas la tournée."],r:"Détail : raison donnée.",m:"French → Riverside."},
{q:'What is suggested about Mr. Okafor\'s fuel expenses?',o:["They will be paid back","He must pay them himself","They are included in a monthly fee","They are paid by the residents"],a:0,c:'p7multi',x:["Frais de carburant remboursés (page web) pour les chauffeurs.","Faux.","Non.","Non."],r:"Croise rôle attribué et conditions.",m:"Fuel reimbursed."}]},
{id:'p7-68',d:[
{k:'Menu',h:['Olive & Thyme Catering – Lunch Menu (minimum order: 10 people)'],t:`**Mediterranean Platter** – $18/person: hummus, falafel, grilled vegetables, pita
**Classic Sandwich Box** – $14/person: assorted sandwiches, salad, cookie
**Pasta Buffet** – $20/person: two pastas, garden salad, bread
Add a dessert tray for $4/person. Orders must be placed 48 hours in advance. Free delivery for orders over $250.`},
{k:'Bon de commande',h:['Order Form #3317','Customer: Ridgeway Architects','Event date: Thursday, June 12, 12:30 P.M.'],t:`Item: Mediterranean Platter × 15
Dessert tray: Yes (× 15)
Delivery: Yes – 40 Harbor Road, 5th floor
Order placed: Tuesday, June 10, 11:00 A.M.
Total: $330`},
{k:'E-mail',h:['To: orders@oliveandthyme.com','From: Nora Field, Ridgeway Architects','Date: June 12'],t:`Hello,
Our lunch arrived on time and the food was delicious. Everyone especially liked the falafel.
However, we received chocolate brownies instead of the fruit tray I had asked for over the phone, and two of our guests are unable to eat chocolate. I realize the order form did not specify the type of dessert, but I would appreciate it if you could note my preference for future orders.
Nora Field`}],
qs:[
{q:'What is indicated about Olive & Thyme Catering?',o:["It requires orders for at least ten people","It only serves vegetarian food","It charges for every delivery","It accepts same-day orders"],a:0,c:'p7detail',x:["Minimum order: 10 people.","Non (sandwichs, pâtes…).","Gratuite au-delà de 250 $.","48 h à l'avance."],r:"Détail : en-tête et note.",m:"Minimum 10."},
{q:'How was the total of $330 calculated?',o:["Fifteen platters and fifteen desserts","Fifteen platters only","Fifteen pasta buffets","Fifteen platters plus a delivery fee"],a:0,c:'p7multi',x:["15 × (18 + 4) = 330 $.","15 × 18 = 270 $.","15 × 20 = 300 $.","Livraison gratuite au-delà de 250 $."],r:"Croise prix (menu) et quantités (bon).",m:"15 × 22 = 330."},
{q:'What is suggested about the order?',o:["It was placed with enough notice","It was delivered late","It was placed on the day of the event","It qualified for a discount"],a:0,c:'p7multi',x:["Mardi 11 h → jeudi 12 h 30 : plus de 48 h.","Arrivé à l'heure (e-mail).","Mardi ≠ jeudi.","Non mentionné."],r:"Croise délai (menu) et dates (bon).",m:"Tue → Thu = > 48 h."},
{q:'What problem does Ms. Field mention?',o:["She received the wrong dessert","The food was cold","Part of the order was missing","The delivery address was wrong"],a:0,c:'p7detail',x:["Brownies au lieu d'un plateau de fruits.","Non.","Non.","Non."],r:"Détail : « However, … ».",m:"Brownies ≠ fruit."},
{q:'What does Ms. Field request?',o:["That her preference be recorded","A full refund","A new delivery","A discount on her next order"],a:0,c:'p7req',x:["« Note my preference for future orders ».","Non.","Non.","Non."],r:"Demande : dernière phrase.",m:"Note my preference."}]},
{id:'p7-69',d:[
{k:'Offre d\'emploi',h:['Hiring: Bilingual Travel Consultant – Seaview Travel (Lisbon office)'],t:`Seaview Travel is looking for a travel consultant to plan trips for corporate clients. Requirements: fluency in English and Portuguese; at least three years of experience in the travel industry; knowledge of airline booking systems. Spanish is an advantage.
Interviews will take place from May 5 to May 9. Send your CV to hr@seaviewtravel.pt by April 28.`},
{k:'CV (résumé)',h:['Carolina Mendes – Summary'],t:`Languages: Portuguese (native), English (fluent), Spanish (intermediate)
Experience: Booking agent, Atlântico Airlines (2019–2021); Travel consultant, Lusa Tours (2021–present), organizing group trips for schools and sports clubs
Skills: Amadeus and Sabre booking systems; event planning
Sent: April 25`},
{k:'E-mail',h:['To: Carolina Mendes','From: Rui Almeida, Seaview Travel','Date: April 30'],t:`Dear Ms. Mendes,
Thank you for your application. We were impressed by your experience and would like to invite you to an interview at our Lisbon office on May 7 at 10:00 A.M.
During the interview, you will be asked to plan a sample business trip for a client traveling to three cities in one week. Since most of our clients are companies rather than groups, we would also like to hear how you would adapt your current experience to this type of customer.
Kind regards,
Rui Almeida, Hiring Manager`}],
qs:[
{q:'What type of clients does Seaview Travel mainly serve?',o:["Businesses","Schools","Sports clubs","Families"],a:0,c:'p7detail',x:["Corporate clients / companies.","Clients actuels de Ms. Mendes.","Clients actuels de Ms. Mendes.","Non."],r:"Détail répété dans deux documents.",m:"Corporate = businesses."},
{q:'How does Ms. Mendes meet the experience requirement?',o:["She has worked in the travel industry for more than three years","She has managed a travel agency","She studied tourism at university","She speaks three languages"],a:0,c:'p7multi',x:["2019 → aujourd'hui : plus de 3 ans.","Non.","Non mentionné.","Langues ≠ expérience."],r:"Croise exigence et parcours.",m:"2019–present > 3 ans."},
{q:'What advantage does Ms. Mendes have over some other candidates?',o:["She has some knowledge of Spanish","She lives in Lisbon","She has worked for Seaview Travel before","She has a driver's license"],a:0,c:'p7multi',x:["Espagnol = atout mentionné dans l'offre.","Non mentionné.","Non.","Non mentionné."],r:"Croise « advantage » (offre) et compétences (CV).",m:"Spanish = plus."},
{q:'What is indicated about Ms. Mendes\'s application?',o:["It was sent before the deadline","It was sent after April 28","It did not include a CV","It was sent to the wrong address"],a:0,c:'p7multi',x:["25 avril < 28 avril.","Faux.","Non.","Non mentionné."],r:"Compare les dates.",m:"25 < 28."},
{q:'What will Ms. Mendes be asked to do at the interview?',o:["Design a travel plan","Give a presentation in Spanish","Take a written exam on airlines","Meet a corporate client"],a:0,c:'p7detail',x:["Planifier un voyage d'affaires type.","Non.","Non.","Non."],r:"Détail : « you will be asked to… ».",m:"Plan a sample trip."}]},
{id:'p7-70',d:[
{k:'Avis de rappel',h:['PRODUCT RECALL – HomeChef KX-20 Electric Kettle'],t:`HomeChef is voluntarily recalling KX-20 electric kettles sold between January 1 and April 30 with serial numbers beginning with "KX20-B." In some units, the handle may become loose over time.
Customers should stop using affected kettles immediately. HomeChef will provide either a free replacement kettle or a full refund. To request one, complete the form at homechef.com/recall and keep the kettle until you receive a prepaid return box.
Kettles with serial numbers beginning with "KX20-A" or "KX20-C" are not affected.`},
{k:'Lettre',h:['To: HomeChef Customer Care','From: Paolo Ricci','Date: May 12'],t:`Dear Customer Care,
I bought a KX-20 kettle in March, and its serial number begins with KX20-B. I filled out the online recall form on May 6 and chose a replacement, but I have not yet received the return box.
I do not have regular access to the Internet, which is why I am writing by post. Please send any further information to my home address: 14 Via Roma, Turin.
Sincerely,
Paolo Ricci`},
{k:'Lettre',h:['To: Paolo Ricci','From: HomeChef Customer Care','Date: May 19'],t:`Dear Mr. Ricci,
We apologize for the delay. Because of the large number of requests, return boxes are being sent in the order in which forms were received. Your box was shipped on May 17 and should arrive within five business days.
Your replacement will be sent as soon as we receive your old kettle. As a gesture of goodwill, we have also enclosed a voucher for 20% off your next HomeChef purchase.
Sincerely,
HomeChef Customer Care`}],
qs:[
{q:'Why is the kettle being recalled?',o:["A part may not stay attached","It may overheat","The cord is too short","It leaks water"],a:0,c:'p7detail',x:["La poignée peut se desserrer.","Non mentionné.","Non mentionné.","Non mentionné."],r:"Paraphrase : handle may become loose = part may not stay attached.",m:"Loose handle."},
{q:'What is indicated about Mr. Ricci\'s kettle?',o:["It is affected by the recall","It was bought in January","It has a KX20-A serial number","It was already returned"],a:0,c:'p7multi',x:["Acheté en mars + série KX20-B → concerné.","Mars.","B.","Pas encore."],r:"Croise numéro de série et dates (avis + lettre).",m:"March + B = recall."},
{q:'Why did Mr. Ricci write a letter?',o:["He cannot easily use the Internet","He lost his receipt","He wants a refund instead","He received a damaged box"],a:0,c:'p7detail',x:["« I do not have regular access to the Internet ».","Non.","Il a choisi un remplacement.","Il n'a pas reçu de boîte."],r:"Détail : raison donnée.",m:"No Internet → letter."},
{q:'What does HomeChef explain about the delay?',o:["Requests are being handled in order","Mr. Ricci's form was incomplete","The replacement kettles are out of stock","The postal service was on strike"],a:0,c:'p7detail',x:["Dans l'ordre de réception des formulaires.","Non.","Non mentionné.","Non mentionné."],r:"Détail : explication du retard.",m:"In the order received."},
{q:'What will Mr. Ricci most likely receive in addition to a new kettle?',o:["A discount on a future purchase","A full refund","A free second kettle","An extended warranty"],a:0,c:'p7multi',x:["Bon de 20 % sur le prochain achat.","Il a choisi le remplacement, pas le remboursement.","Non.","Non mentionné."],r:"Croise choix (lettre 1) et geste commercial (lettre 2).",m:"Voucher 20 %."}]},
{id:'p7-71',d:[
{k:'Programme',h:['Northern Retail Summit – Day 1 (Hotel Aurora, Oslo)'],t:`09:00 Opening remarks
09:30 "Customer Loyalty in the Digital Age" – Erik Lund, Nordmark Stores
11:00 "Reducing Packaging Waste" – Anja Berg, GreenPack
13:30 "Pricing Strategies for Small Retailers" – Marcus Holm, Holm Consulting
15:00 Networking reception
Workshops on Day 2 require separate registration.`},
{k:'Confirmation',h:['Registration Confirmation – Northern Retail Summit'],t:`Participant: Sofie Andersen, Fjord Gifts
Registration type: Day 1 only
Fee paid: NOK 1,800
Note: Your badge can be collected at the registration desk from 08:00 on the day of the event.`},
{k:'E-mail',h:['To: All registered participants','From: Summit Organizers','Date: September 2'],t:`Dear participants,
We regret to inform you that Marcus Holm is unable to attend the summit because of a family emergency. His session will be presented by his colleague, Ingrid Svendsen, who co-authored the research on which the presentation is based. The time and room of the session remain unchanged.
In addition, due to high demand, we have added a second networking reception on Day 2 at 17:00.
Kind regards,
Summit Organizers`}],
qs:[
{q:'What topic will be presented by Ms. Svendsen?',o:["Pricing for small shops","Customer loyalty","Packaging waste","Networking"],a:0,c:'p7multi',x:["Elle remplace Marcus Holm : « Pricing Strategies for Small Retailers ».","Erik Lund.","Anja Berg.","Ce n'est pas une présentation."],r:"Croise remplacement (e-mail) et programme.",m:"Holm → pricing."},
{q:'Why is Ms. Svendsen qualified to give the presentation?',o:["She helped write the research","She organized the summit","She works for GreenPack","She attended last year"],a:0,c:'p7detail',x:["Co-autrice de l'étude.","Non.","Non.","Non mentionné."],r:"Détail : relative « who co-authored… ».",m:"Co-authored = helped write."},
{q:'What time will Ms. Svendsen\'s session start?',o:["13:30","09:30","11:00","15:00"],a:0,c:'p7multi',x:["L'horaire de M. Holm reste inchangé.","Lund.","Berg.","Réception."],r:"Croise « time unchanged » et le programme.",m:"Unchanged = 13:30."},
{q:'What is suggested about Ms. Andersen?',o:["She will not attend the new reception","She will attend a Day 2 workshop","She paid for two days","She will pick up her badge on Day 2"],a:0,c:'p7multi',x:["Inscrite Jour 1 seulement ; nouvelle réception le Jour 2.","Inscription Jour 1 uniquement.","Non.","Jour 1."],r:"Croise inscription (confirmation) et ajout (e-mail).",m:"Day 1 only ≠ Day 2 reception."},
{q:'When can Ms. Andersen collect her badge?',o:["From 08:00 on Day 1","The day before the summit","At the networking reception","By mail"],a:0,c:'p7detail',x:["Dès 8 h le jour de l'événement.","Non.","Non.","Non."],r:"Détail : note de la confirmation.",m:"From 08:00."}]},
{id:'p7-72',d:[
{k:'Annonce',h:['Greenfield Arts Fund – Small Grants Program'],t:`The Greenfield Arts Fund offers grants of up to $5,000 to local artists and arts groups for projects that take place within Greenfield County. Priority is given to projects that involve young people or take place in public spaces.
Applications must include a project description, a budget, and two letters of support. The deadline for this round is February 28. Decisions will be announced by April 15.`},
{k:'Formulaire',h:['Grant Application – Summary'],t:`Applicant: Maya Torres (muralist)
Project title: "Our River" community mural
Location: Wall of the Greenfield Public Library (facing Main Street)
Description: A 20-meter mural designed and painted with 30 students from Greenfield High School over eight weekends.
Amount requested: $4,800
Attachments: project description, budget, one letter of support (from the school principal)
Submitted: February 20`},
{k:'Lettre',h:['To: Maya Torres','From: Greenfield Arts Fund','Date: March 3'],t:`Dear Ms. Torres,
Thank you for your application. Our committee was enthusiastic about your project. However, your application is currently incomplete. Please send the missing document by March 10 so that your application can be reviewed with the others in this round.
We also note that the library has asked that work on its wall take place only when the library is closed.
Sincerely,
Greenfield Arts Fund`}],
qs:[
{q:'What kind of projects receive priority?',o:["Projects involving young people","Projects outside the county","Projects costing over $5,000","Projects by professional groups only"],a:0,c:'p7detail',x:["« Priority is given to projects that involve young people… ».","Doivent avoir lieu dans le comté.","Maximum 5 000 $.","Artistes et groupes locaux."],r:"Détail.",m:"Priority → young people / public spaces."},
{q:'Why is Ms. Torres\'s project likely to be viewed favorably?',o:["It involves students and a public space","It is the cheapest project","It will be finished in one weekend","It is outside Greenfield County"],a:0,c:'p7multi',x:["Lycéens + mur visible depuis la rue : les deux priorités.","Non indiqué.","Huit week-ends.","Dans le comté."],r:"Croise priorités (annonce) et projet (formulaire).",m:"Students + public wall."},
{q:'What document is missing from Ms. Torres\'s application?',o:["A second letter of support","A budget","A project description","A photo of the wall"],a:0,c:'p7multi',x:["Deux lettres exigées, une seule fournie.","Fourni.","Fourni.","Non exigé."],r:"Croise exigences et pièces jointes.",m:"Two letters required, one sent."},
{q:'What is indicated about Ms. Torres\'s application?',o:["It was submitted before the deadline","It requested more than the maximum","It was rejected","It was submitted on March 3"],a:0,c:'p7multi',x:["20 février < 28 février.","4 800 $ < 5 000 $.","Elle est incomplète, pas rejetée.","3 mars = date de la lettre."],r:"Compare dates et montants.",m:"Feb 20 < Feb 28."},
{q:'What does the library request?',o:["That painting be done outside opening hours","That the mural be smaller","That students not participate","That the project start in April"],a:0,c:'p7detail',x:["Travail seulement quand la bibliothèque est fermée.","Non.","Non.","Non."],r:"Paraphrase : only when closed = outside opening hours.",m:"Closed = hors horaires."}]}
);
