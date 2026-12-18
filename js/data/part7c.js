/* Part 7 – documents multiples, série 2. Documents originaux. */
window.TOEIC = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
TOEIC.p7.push(
{id:'p7-31',d:[
{k:'Annonce',h:['Summit Cloud Storage – Business Plans'],t:`Starter: 1 TB, up to 5 users — $20/month
Team: 5 TB, up to 20 users — $65/month
Enterprise: Unlimited storage, unlimited users, 24/7 phone support — $180/month
All plans include automatic backups and e-mail support. Annual subscriptions receive two months free.`},
{k:'E-mail',h:['To: sales@summitcloud.com','From: Tariq Hassan, Hassan Architecture','Date: March 3'],t:`Hello,
Our firm has 14 employees, and we currently store about 3 TB of drawings and project files. We expect to hire a few more architects this year, but we don\'t anticipate exceeding 20 staff. Phone support isn\'t essential for us; e-mail is fine.
We would prefer to pay once a year if that reduces the cost. Could you also tell me whether you offer a free trial?
Tariq Hassan`}],
qs:[
{q:'What is included in all plans?',o:['Automatic backups','Phone support','Unlimited users','Unlimited storage'],a:0,c:'p7detail',x:['« All plans include automatic backups ».','Seulement Enterprise.','Seulement Enterprise.','Seulement Enterprise.'],r:'Distingue le commun et le spécifique.',m:'« All » = commun.'},
{q:'Which plan is most suitable for Mr. Hassan\'s firm?',o:['Starter','Team','Enterprise','None of the plans'],a:1,c:'p7multi',x:['5 utilisateurs, 1 To : insuffisant.','20 utilisateurs, 5 To : suffisant pour 14-20 personnes et 3 To.','Inutilement cher (pas besoin du téléphone).','Le plan Team convient.'],r:'Croise besoins (users, To) et offres.',m:'Une question, deux preuves.'},
{q:'How many months would Mr. Hassan pay for in a year?',o:['Ten','Eleven','Twelve','Fourteen'],a:0,c:'p7multi',x:['Annuel = 2 mois offerts → 10 mois payés.','Rien dans le texte ne permet d\'affirmer cela.','Sans remise annuelle.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise la préférence (annuel) et l\'offre (2 mois gratuits).',m:'12 − 2.'},
{q:'What does Mr. Hassan ask about?',o:['Testing the service for free','Hiring architects','Storing paper documents','Getting a discount for 14 users'],a:0,c:'p7detail',x:['Free trial.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Demande en fin d\'e-mail.',m:'Free trial = essai gratuit.'},
{q:'In the e-mail, the word "anticipate" is closest in meaning to',o:['expect','prevent','welcome','delay'],a:0,c:'p7syn',x:['Prévoir.','Empêcher.','Accueillir.','Retarder.'],r:'Remplace et relis.',m:'Anticipate = expect.'}]},

{id:'p7-32',d:[
{k:'Avis',h:['Granby Community Pool – Winter Schedule'],t:`Lap swimming: Mon–Fri 6:00–8:30 A.M. and 6:00–9:00 P.M.
Family swim: Sat–Sun 10:00 A.M.–4:00 P.M.
Swimming lessons (ages 5–12): Tues and Thurs 4:00–5:30 P.M.
The pool will be closed for maintenance from January 20 to January 26.
Annual passes: Adult $220, Child $110. Single visit: $6.`},
{k:'E-mail',h:['To: info@granbypool.org','From: Melissa Grant','Date: January 12'],t:`Hello,
I\'d like to sign up my 8-year-old son for swimming lessons. He finishes school at 3:30 P.M., so the timing works perfectly. I also plan to swim myself early in the morning before work, at least three times a week.
Would it be cheaper for me to buy an annual pass rather than paying for each visit? Also, will lessons still take place during the week of January 20?
Melissa Grant`}],
qs:[
{q:'When will Ms. Grant most likely swim?',o:['On weekday mornings','On Saturday afternoons','On Tuesday evenings','On Sunday mornings'],a:0,c:'p7multi',x:['Tôt le matin avant le travail : créneau lap swimming 6:00–8:30 en semaine.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise sa préférence et le planning.',m:'Deux preuves.'},
{q:'How old is Ms. Grant\'s son?',o:['Five','Eight','Ten','Twelve'],a:1,c:'p7detail',x:['Âge minimum.','8-year-old.','Rien dans le texte ne permet d\'affirmer cela.','Âge maximum.'],r:'Piège de chiffres.',m:'À quoi se rapporte le chiffre ?'},
{q:'Would an annual pass most likely be cheaper for Ms. Grant?',o:['Yes, because she would swim more than 37 times a year','No, because single visits are cheaper','No, because passes are only for children','Yes, because lessons are included'],a:0,c:'p7multi',x:['220 ÷ 6 ≈ 37 visites ; 3 fois par semaine ≈ 150 visites par an.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).','Non mentionné.'],r:'Calcul croisé.',m:'Seuil de rentabilité.'},
{q:'What is the answer to Ms. Grant\'s question about the week of January 20?',o:['There will be no lessons that week','Lessons will move to Saturday','Lessons will be shorter','Lessons will take place as usual'],a:0,c:'p7multi',x:['Piscine fermée du 20 au 26 janvier.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Contredit la fermeture.'],r:'Croise sa question et l\'avis de fermeture.',m:'Fermeture = pas de cours.'},
{q:'What is suggested about the swimming lessons?',o:['They start after the end of the school day','They are for adults','They are free with a pass','They take place on weekends'],a:0,c:'p7infer',x:['16 h, après la fin de l\'école à 15 h 30.','5–12 ans.','Non mentionné.','Mardi et jeudi.'],r:'Inférence prouvée.',m:'Horaires croisés.'}]},

{id:'p7-33',d:[
{k:'Article',h:['Westfield Opens Innovation Hub'],t:`The city of Westfield opened its Innovation Hub on Monday, a shared workspace for startups located in the former central post office. Entrepreneurs can rent a desk for $150 per month or a private office for $600 per month. Members have access to meeting rooms, high-speed Internet, and monthly workshops led by business experts.
"We want young companies to stay in Westfield instead of moving to larger cities," said Mayor Ellen Price.`},
{k:'E-mail',h:['To: hub@westfield.gov','From: Jonas Becker, CEO, Brightlane Apps','Date: May 4'],t:`Hello,
I read about the Innovation Hub in the local newspaper. My company currently has four employees working from my home, and we need a quieter place where we can also meet clients. A private office would be ideal, but our budget is limited to $500 per month. Are there any discounts for startups that sign a one-year agreement?
Jonas Becker`}],
qs:[
{q:'What is indicated about the Innovation Hub building?',o:['It was previously used for another purpose','It was built last year','It is located outside the city','It belongs to a private company'],a:0,c:'p7detail',x:['Ancien bureau de poste.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Former = ancien.',m:'Paraphrase.'},
{q:'Why did the city open the hub?',o:['To keep new businesses in the area','To attract tourists','To replace the post office','To house city employees'],a:0,c:'p7detail',x:['Citation de la maire.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Paraphrase de la citation.',m:'Stay instead of moving.'},
{q:'How did Mr. Becker learn about the hub?',o:['From a newspaper article','From the mayor','From a workshop','From a client'],a:0,c:'p7detail',x:['« I read about it in the local newspaper ».','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Read about = article.'},
{q:'What problem does Mr. Becker\'s request present?',o:['A private office costs more than his budget','There is no meeting room','The hub only accepts single desks','The hub is full'],a:0,c:'p7multi',x:['600 $ > 500 $.','Il y a des salles.','Rien dans le texte ne permet d\'affirmer cela.','Non mentionné.'],r:'Croise budget et prix.',m:'Deux preuves.'},
{q:'What will Mr. Becker most likely do if no discount is available?',o:['Consider renting desks instead','Move to a larger city','Close his company','Hire more staff'],a:0,c:'p7infer',x:['Inférence la plus prudente : solution moins chère (bureaux partagés).','Non suggéré.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Choisis la déduction la mieux appuyée.',m:'Inférer n\'est pas inventer.'}]},

{id:'p7-34',d:[
{k:'Programme',h:['Global Logistics Forum – Hamburg – Day 2 (June 11)'],t:`9:00 Keynote: "Green Shipping" – Dr. Anna Sorensen (Main Hall)
10:30 Panel: Port Automation (Room 2)
12:00 Lunch (Terrace)
13:30 Workshop: Customs Software – Raj Mehta (Room 4, max. 30 participants, registration required)
15:00 Networking session (Main Hall)`},
{k:'E-mail',h:['To: Forum Participants','From: Forum Organizers','Date: June 9'],t:`Due to high demand, Raj Mehta\'s workshop has been moved to the Main Hall, and the participant limit has been removed. Registration is no longer required. As a result, the networking session will take place on the Terrace instead.`},
{k:'E-mail',h:['To: Paolo Ricci','From: Ingrid Holm','Date: June 10'],t:`Paolo,
I couldn\'t register for the customs software workshop last week because it was full, but I just saw the update — great news! Let\'s sit together. I\'ll also stay for the networking session afterward. I\'ll meet you at the entrance of the room ten minutes before the workshop begins.
Ingrid`}],
qs:[
{q:'Why was the workshop moved?',o:['Many people wanted to attend','The speaker was late','Room 4 was being repaired','The keynote was canceled'],a:0,c:'p7detail',x:['Due to high demand.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'High demand = many people.',m:'Paraphrase.'},
{q:'Where will Ms. Holm meet Mr. Ricci?',o:['At the Main Hall','At Room 4','At the Terrace','At Room 2'],a:0,c:'p7multi',x:['Atelier déplacé dans le Main Hall.','Ancienne salle.','Nouveau lieu du networking.','Panel.'],r:'Croise le programme et la mise à jour.',m:'Mise à jour > programme initial.'},
{q:'At what time will they most likely meet?',o:['13:20','13:30','14:50','12:00'],a:0,c:'p7multi',x:['10 min avant 13:30.','Début.','Rien dans le texte ne permet d\'affirmer cela.','Déjeuner.'],r:'Calcul à partir du programme.',m:'Ten minutes before.'},
{q:'Where will the networking session take place?',o:['On the Terrace','In the Main Hall','In Room 4','In Room 2'],a:0,c:'p7multi',x:['Déplacée sur la terrasse.','Lieu initial, piège.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Le changement de lieu en cascade.',m:'As a result = conséquence.'},
{q:'What is suggested about Ms. Holm?',o:['She was unable to register earlier','She is a speaker','She organized the forum','She will leave before the networking session'],a:0,c:'p7infer',x:['« Couldn\'t register … because it was full ».','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Elle reste.'],r:'Inférence prouvée.',m:'Une preuve.'}]},

{id:'p7-35',d:[
{k:'Page web',h:['Ferraro Kitchen Supply – Returns Policy'],t:`Unused items in their original packaging may be returned within 30 days of delivery for a full refund. Items returned between 31 and 60 days receive store credit only. Custom-engraved products cannot be returned. Return shipping is free for orders over $100; otherwise, a $9 shipping fee will be deducted from the refund.`},
{k:'Bon de commande',h:['Order #F-5530 – Delivered: February 2'],t:`Customer: Noor Abbasi
Chef\'s knife (engraved "Noor") – $85
Cast-iron skillet – $60
Order total: $145`},
{k:'E-mail',h:['To: returns@ferrarokitchen.com','From: Noor Abbasi','Date: February 20'],t:`Hello,
I would like to return both items from order #F-5530. The skillet is too heavy for my needs, and I\'ve decided I don\'t need the knife after all. Both are unused and still in their boxes. Please let me know how to proceed.
Noor Abbasi`}],
qs:[
{q:'Which item can Ms. Abbasi return?',o:['Only the skillet','Only the knife','Both items','Neither item'],a:0,c:'p7multi',x:['Le couteau est gravé : non retournable.','Gravé : impossible.','Le couteau est exclu.','La poêle est retournable.'],r:'Croise la politique et le bon de commande.',m:'Engraved = exclu.'},
{q:'What will Ms. Abbasi most likely receive for the skillet?',o:['A full refund','Store credit','A replacement','Nothing'],a:0,c:'p7multi',x:['Livré le 2 février, retour le 20 : moins de 30 jours.','31-60 jours seulement.','Non demandé.','Incorrect ici : la forme ou le sens ne convient pas (voir la règle ci-dessous).'],r:'Calcule le délai.',m:'20 − 2 = 18 jours.'},
{q:'What is indicated about the knife?',o:['It was personalized','It was delivered separately','It was damaged','It was on sale'],a:0,c:'p7detail',x:['Engraved "Noor" = personnalisé.','Non mentionné : une seule livraison le 2 février.','Elle dit qu\'il est neuf et non utilisé.','Non mentionné.'],r:'Paraphrase : engraved with a name = personalized.',m:'Gravé = personnalisé.'},
{q:'Why does Ms. Abbasi want to return the skillet?',o:['It is too heavy','It is damaged','It arrived late','It is the wrong size'],a:0,c:'p7detail',x:['Too heavy.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Détail.',m:'Heavy = lourd.'},
{q:'What is NOT mentioned in the returns policy?',o:['Exchanges for a different color','Store credit','Return shipping costs','Items that cannot be returned'],a:0,c:'p7not',x:['Non mentionné.','Mentionné.','Mentionné.','Mentionné (engraved).'],r:'NOT.',m:'3 coches.'}]},

{id:'p7-36',d:[
{k:'Annonce',h:['Call for Proposals – Lakeview Arts Festival'],t:`The Lakeview Arts Festival (August 14–16) invites local artists to submit proposals for outdoor installations. Selected artists will receive $2,000 to cover materials. Proposals must include a sketch, a description of materials, and a budget. Installations must be able to withstand rain and wind. Deadline: May 31. Winners will be notified by June 15.`},
{k:'E-mail',h:['To: proposals@lakeviewarts.org','From: Camille Dubois','Date: May 28'],t:`Dear Selection Committee,
Attached please find my proposal for a large mobile made of recycled aluminum cans. I have included a sketch and a description of materials. The total cost would be approximately $1,800. Aluminum is lightweight but very durable, and the piece will be anchored with steel cables to resist strong winds.
Camille Dubois`},
{k:'E-mail',h:['To: Camille Dubois','From: Lakeview Arts Festival','Date: June 12'],t:`Dear Ms. Dubois,
Congratulations! Your proposal has been selected. Before we can release the funds, please send us the detailed budget, which was missing from your submission. Installation will take place on August 12 and 13. Our volunteers will be available to help you.`}],
qs:[
{q:'What is the purpose of the first document?',o:['To invite artists to apply','To sell festival tickets','To announce winners','To recruit volunteers'],a:0,c:'p7main',x:['Call for proposals.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Titre.',m:'Call for = appel à.'},
{q:'What required item did Ms. Dubois fail to include?',o:['A budget','A sketch','A description of materials','A cover letter'],a:0,c:'p7multi',x:['Le budget manquait (3e document) et était requis (1er).','Inclus.','Inclus.','Non requis.'],r:'Croise exigences et contenu envoyé.',m:'Liste requise − liste envoyée.'},
{q:'How does Ms. Dubois address one of the festival\'s requirements?',o:['By anchoring her work with cables','By using expensive materials','By working with volunteers','By finishing early'],a:0,c:'p7multi',x:['Résister au vent : câbles d\'acier.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.','Rien dans le texte ne permet d\'affirmer cela.'],r:'Croise exigence (vent) et solution.',m:'Exigence ↔ réponse.'},
{q:'When was Ms. Dubois most likely notified?',o:['Before the stated notification date','After June 15','On May 31','On August 12'],a:0,c:'p7multi',x:['12 juin < 15 juin.','Rien dans le texte ne permet d\'affirmer cela.','Date limite.','Installation.'],r:'Compare les dates.',m:'Date + date.'},
{q:'What is suggested about Ms. Dubois\'s project?',o:['Its cost is within the amount offered','It will be displayed indoors','It is made of wood','It will be installed after the festival'],a:0,c:'p7infer',x:['1 800 $ ≤ 2 000 $.','Installation extérieure.','Aluminium.','12-13 août, avant.'],r:'Croise coût et financement.',m:'Calcul simple.'}]}
);
