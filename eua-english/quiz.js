const quiz=document.querySelector('#quiz'),checkout=document.querySelector('#checkout'),body=document.querySelector('#quiz-body'),dock=document.querySelector('#quiz-dock');
const price=29.90;
const fmt=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD'});
const el=(tag,className,text)=>{let n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;};
const button=(label,className,fn)=>{let b=el('button',className,label);b.type='button';b.addEventListener('click',fn);return b;};
const questionBank=[
 {id:'meta',tema:'Your goal',pergunta:'What would you like to do with Brazilian party snacks?',opcoes:['Develop a side business','Cook from home','Start my own food business','Grow my current menu','Cook for family and friends'],icons:['💰','🏠','🚀','📈','❤️']},
 {id:'experiencia',tema:'Your experience',pergunta:'What\'s your cooking experience today?',opcoes:['I\'m starting from scratch','I already make some snacks','I already sell food by order','I already run a food business'],icons:['🌱','🍴','📦','🏪']},
 {id:'renda',tema:'Your business goal',extra:true,pergunta:'If you plan to sell, what additional monthly revenue would you aim for?',opcoes:['Up to $250','$251 to $500','$501 to $1,000','More than $1,000','Not sure yet','I don\'t plan to sell or prefer not to answer']},
 {id:'desafio',tema:'Your biggest challenge',pergunta:'What\'s holding you back from starting or growing?',opcoes:['I don\'t know the recipes','I\'m worried about wasting money','I don\'t know what to charge','I don\'t know how to find customers','I can\'t make consistent batches'],icons:['🍳','🛒','🧮','📲','⚖️']},
 {id:'tecnica',tema:'Your technique',extra:true,pergunta:'Which preparation skill would you most like to master?',opcoes:['Getting the dough texture right','Keeping the snacks from splitting while frying','Making delicious fillings','Freezing snacks','Shaping evenly sized snacks']},
 {id:'receita',tema:'Your first recipe',pergunta:'Which Brazilian party snack would you like to make first?',opcoes:['Coxinha (chicken croquette)','Empada (mini savory pie)','Beef croquette','Esfirra (baked pastry)','Brazilian sausage roll','Mini potato roll','All of them'],photos:['dg-coxinha.jpg','empada.jpg','croquete.jpg','esfiha.jpg','enroladinho.jpg','pao-batata.jpg','dg-cento-pronto.jpg']},
 {id:'publico',tema:'Your first batch',pergunta:'Who would you make your first batch for?',opcoes:['Family and friends','Neighbors and acquaintances','Parties and birthdays','Customers through social media','My existing customers'],icons:['👨‍👩‍👧','🤝','🎉','📱','🛍️']},
 {id:'cento',tema:'Local pricing',pergunta:'If you know, what would 100 party-size snacks cost in your area?',opcoes:['Under $30','$30–$50','$51–$80','More than $80','Not sure yet'],note:'Your answer helps compare the planned course price with what a local party order might cost.'},
 {id:'prazo',tema:'Your next step',pergunta:'When would you like to start?',opcoes:['Today','This week','This month','Just exploring'],icons:['⚡','📅','🗓️','🔎']},
 {id:'duvida',tema:'Before you decide',extra:true,pergunta:'What would you like to do after seeing your plan?',opcoes:['Explore enrollment','See the lesson topics','See the extras','Learn how access works','Ask a question','Just get my free plan']}
];
questionBank.push(
 {id:'canal',tema:'Getting the word out',pergunta:'Which way would you use to reach customers?',opcoes:['WhatsApp and local community groups','Instagram and social media','Paid ads','Local partnerships or creators','Word of mouth','Not sure how to find customers yet','I only want to cook for myself and family'],icons:['📱','📸','📣','🤝','🗣️','💡','🏠']},
 {id:'oferta',tema:'Your planned investment',pergunta:'Would the planned $29.90 New Year price fit your budget?',opcoes:['Yes, I would like to learn more','I would like to see more of the course','Not in my budget right now'],icons:['✓','🔎','🌱']}
);
questionBank.push({id:"certificado",tema:"Certificate of Completion",pergunta:"Would a certificate of completion with no expiration date help you feel more confident sharing your skills and exploring extra income?",opcoes:["Yes, I would like to show what I learned", "Yes, it would be a personal achievement", "Maybe, I would like more details", "I prefer to focus on practical skills"],icons:["✓","★","?","🍴"]});
const shortOrder=['meta','receita','experiencia','desafio','cento','certificado'];
const standardOrder=['meta','receita','experiencia','desafio','publico','cento','prazo','certificado'];
const nineOrder=['meta','receita','experiencia','desafio','publico','canal','cento','prazo','certificado','oferta'];
function selectQuestions(mode){return mode===10?questionBank.filter(q=>!['canal','oferta'].includes(q.id)):(mode===5?shortOrder:mode===9?nineOrder:standardOrder).map(id=>questionBank.find(q=>q.id===id));}
let quizMode=9,questions=selectQuestions(9),answers={},idx=0,screen='welcome',bridgePassed=false,returnToQuiz=false;
const courseWhatsApp='https://wa.me/5598985838710?text='+encodeURIComponent('Hello! I took the Dgustar quiz and would like to ask about the planned English edition.');
function trackQuiz(event,details={}){
 // Local, consent-neutral event queue for a future approved measurement integration.
 // No contact, answer text, purchase claim or network request is sent.
 (window.dataLayer=window.dataLayer||[]).push({event,quiz_version:'dgustar-us-en-v1-cert',quiz_length:questions.length,...details});
}
function focusHeading(root){const h=root.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}body.scrollTop=0;}
function resetQuiz(mode=quizMode){quizMode=mode;questions=selectQuestions(mode);answers={};idx=0;bridgePassed=false;screen='welcome';paint();}
function openQuiz(mode=9){if(quizMode!==mode||!body.firstElementChild)resetQuiz(mode);if(!quiz.open)quiz.showModal();focusHeading(body);}
function quizNav(root,back){let n=el('div','quiz-bottom');if(back)n.append(button('‹ Back','',back));else n.append(el('span','',''));n.append(button('Start over','',()=>resetQuiz(quizMode)));root.append(n);}
function meter(root,label,count){
 let progress=el('div','quiz-progress');progress.append(el('span','',label),el('span','quiz-step-label',(idx===questions.length-1?'Last · ':'')+count));root.append(progress);
 let bar=el('div','quiz-segments');bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',String(questions.length));bar.setAttribute('aria-valuenow',String(idx));bar.setAttribute('aria-label','Questions answered');
 for(let i=0;i<questions.length;i++){let seg=el('span',i<idx?'done':i===idx?'current':'');seg.setAttribute('aria-hidden','true');bar.append(seg);}root.append(bar);
}
function welcome(root){
 root.classList.add('quiz-welcome','quiz-minimal-welcome');
 const intro=el('div','quiz-minimal-intro');intro.append(el('p','eyebrow','YOUR FREE PLAN'));
 const title=el('h2','quiz-welcome-title');title.append(document.createTextNode('Find your path to '),el('span','quiz-headline-accent','Brazilian party snacks.'));intro.append(title);
 intro.append(el('p','quiz-lead','Answer '+questions.length+' quick questions and get a 3-step plan to get started in your kitchen, learn the techniques and explore pricing.'));root.append(intro);
 if(window.DgustarGoals){const slot=el('div','goal-slot quiz-goal-slot');root.append(slot);window.DgustarGoals.mount(slot,{context:'quiz'});}
 const proof=el('div','quiz-minimal-proof');const faces=el('div','quiz-food-circles');faces.setAttribute('aria-label','Real photos of Dgustar snacks');
 [['dg-coxinha.jpg','Chicken coxinha'],['dg-variedade.jpg','Assorted party snacks'],['dg-recheio-carne.jpg','Beef-filled snack'],['dg-minis.jpg','Party snacks in preparation'],['dg-cento-pronto.jpg','Finished mini snacks']].forEach(([src,alt])=>{const i=el('img');i.src='assets/'+src;i.alt=alt;faces.append(i)});
 proof.append(faces,el('strong','','More than 9,700 snacks sold'),el('small','','Dgustar store records · Sep–Dec 10, 2026.'));root.append(proof);
 const cta=button('Get my free plan','btn full quiz-start-primary',()=>{screen='questions';idx=0;trackQuiz('quiz_start',{questions:questions.length});paint()});
 dock.append(cta,el('small','quiz-dock-note',questions.length+' questions · No sign-up required.'));dock.hidden=false;
}
function interstitial(root){
 meter(root,'Your next step',idx+' of '+questions.length);
 const pic=el('img','quiz-bridge-photo');pic.src='assets/dg-empanados.jpg';pic.alt='Breaded snacks in a batch';let alreadyBusiness=answers.experiencia>=2||answers.meta===3;
 const title=answers.meta===4?'Make your family celebrations your own.':alreadyBusiness?'Plan production before you sell.':'You don\'t need a storefront to practice.';
 const text=answers.meta===4?'Learn recipes and portions for a special celebration.':alreadyBusiness?'Consistent recipes, measured yield and clear costs can help you decide what to make.':'Try your first recipes at home, measure yield and choose your next step.';
 root.append(pic,el('p','eyebrow','START SMALL'),el('h2','',title),el('p','quiz-lead',text));
 root.append(button('Continue my quiz','btn full',()=>{bridgePassed=true;screen='questions';paint()}));quizNav(root,()=>{idx=Math.max(0,idx-1);screen='questions';paint()});
}
function questionContext(root,q){
 if(q.id==='certificado'){
 const card=el('div','q-context q-cert-card');const im=el('img');im.src='assets/certificado-modelo.svg';im.alt="PREVIEW · NOT ISSUED";const copy=el('div');copy.append(el('b','',"Planned certificate · no expiry"),el('p','',"A record of your learning that does not expire once issued."));card.append(im,copy);root.append(card);
 }
 if(quizMode!==9)return;
 if(q.id==='publico'){
  const card=el('div','q-context q-proof-card');const stats=el('div','q-proof-stats');
  [['9,700+','snacks sold'],['5+ years','in business']].forEach(([n,t])=>{const c=el('div');c.append(el('strong','',n),el('small','',t));stats.append(c)});
  card.append(stats,el('b','','Real kitchen experience.'),el('small','','Dgustar store sales · Sep–Dec 10, 2026. Not student results.'));root.append(card);
 }
 if(q.id==='canal'){
  const card=el('div','q-context q-channel-card');const im=el('img');im.src='assets/dg-cento-pronto.jpg';im.alt='Mini snacks made by Dgustar';const t=el('div');t.append(el('b','','Learning the recipe is the first step.'),el('p','','Next, think about who you\'d like to share your snacks with. Let\'s personalize your plan.'));card.append(im,t);root.append(card);
 }
 if(q.id==='prazo'){
  const card=el('div','q-context q-timeline-card');const items=answers.meta===4||answers.canal===6?[['Learn','the recipe'],['Practice','a batch'],['Plan','the party']]:[['Learn','the recipes'],['Practice','a batch'],['Plan','your order']];
  items.forEach(([a,b])=>{const n=el('div');n.append(el('strong','',a),el('small','',b));card.append(n)});root.append(card);
 }
 if(q.id==='oferta'){
  const active=true;const card=el('div','q-context q-price-card');card.append(el('p','eyebrow','BRAZILIAN PARTY SNACKS'));const priceAnchor=el('div','quiz-anchor');priceAnchor.append(el('span','','Planned regular price'),el('del','','$99.90'),el('span','quiz-intro-off','70% OFF'));card.append(priceAnchor);
  card.append(el('strong','q-price-main',fmt(price)),el('small','q-price-deadline','Planned New Year price · One-time payment · Private preview'));
  card.append(el('p','quiz-discount-savings','Save $70.00'));const benefits=el('div','q-price-benefits');['7 planned lessons + PDF','Automated worksheet planned','Online course'].forEach(t=>benefits.append(el('span','','✓ '+t)));benefits.append(el('span','','✓ '+"Planned certificate · no expiry"));card.append(benefits,el('small','q-price-cost','Ingredients and equipment sold separately.'));card.append(el('small','q-price-cost','Proposed future regular price, not a previously charged price. New Year pricing and checkout are pending confirmation.'));root.append(card);
 }
}
function paint(){
 body.replaceChildren();dock.replaceChildren();dock.hidden=true;quiz.dataset.screen=screen;let root=el('div','quizbody quiz-v2');body.append(root);
 if(screen==='welcome'){welcome(root);focusHeading(root);return;}
 if(screen==='bridge'){interstitial(root);focusHeading(root);return;}
 if(idx>=questions.length){screen='result';result(root);focusHeading(root);return;}
 let q=questions[idx];
 if(q.id==='certificado'&&(answers.meta===4||answers.canal===6))q={...q,pergunta:"Would a certificate of completion with no expiration date help you document your learning?"};
 root.classList.add('quiz-question');meter(root,q.tema,idx+1+' of '+questions.length);questionContext(root,q);root.append(el('h2','',q.pergunta),el('p','quiz-select-hint','Choose one option to continue.'));trackQuiz('quiz_question_view',{question:idx+1,total:questions.length});if(q.note)root.append(el('p','quiz-question-note',q.note));
 if((q.id==='publico'||q.id==='cento'||q.id==='tecnica')&&idx>0&&questions[idx-1].id==='desafio'){
  let hint=answers.meta===4?'Let\'s plan a first batch for your family celebration.':answers.experiencia>=2?'A useful price starts with the actual cost of a batch.':'Start with a test batch in your own kitchen.';
  root.append(el('p','quiz-inline-tip','✓ '+hint));
 }
 let opts=el('div',q.photos?'quiz-options photo-options':'quiz-options');
 q.opcoes.forEach((label,i)=>{let b=button('', 'option'+(answers[q.id]===i?' active':'')+(q.photos?' photo-option':''),()=>{
  const changed=answers[q.id]!==i;answers[q.id]=i;if(changed){trackQuiz('quiz_question_completed',{question:idx+1,total:questions.length});if(q.id==='certificado')trackQuiz('quiz_certificate_interest',{interest:['show_learning','personal_achievement','more_details','practical_skills'][i]});if(q.id==='oferta')trackQuiz('quiz_offer_interest',{interest:['ready','details','not_now'][i]});}idx++;
  // Feedback is inline on the next question; no extra screen to click through.
  if(idx>=questions.length){screen='result';trackQuiz('quiz_completed',{questions:questions.length});}
  paint();
 });
 if(q.photos){let image=el('img');image.src='assets/'+q.photos[i];image.alt='';b.append(image);if(answers[q.id]===i){let mark=el('span','quiz-photo-mark','✓');mark.setAttribute('aria-hidden','true');b.append(mark);}}
 else if(q.icons){let icon=el('span','q-icon',q.icons[i]);icon.setAttribute('aria-hidden','true');b.append(icon);}
 b.append(el('span','q-label',label));if(!q.photos){let tick=el('span','q-choice-mark',answers[q.id]===i?'✓':'');tick.setAttribute('aria-hidden','true');b.append(tick);}b.setAttribute('aria-pressed',String(answers[q.id]===i));opts.append(b);});
 root.append(opts);if(q.photos)root.append(el('p','quiz-privacy','Coxinha and minis: Dgustar photos. Other images show example shapes.'));
 quizNav(root,()=>{if(idx===0){screen='welcome';paint();return;}idx--;paint()});focusHeading(root);
}
function profileFor(a){
 if(a.meta===4||a.canal===6)return 'Family party host';
 if(a.experiencia>=2||a.meta===3)return 'Growing food business';
 if(a.experiencia===1)return 'Ready to build your skills';
 return 'New Brazilian snack maker';
}
function priceComparison(a){return [1,2,3].includes(a.cento);}
function result(root){
 let ownFamily=answers.meta===4||answers.canal===6;
 const notNow=answers.oferta===2;
 let picked=questionBank.find(q=>q.id==='receita').opcoes[answers.receita]||'Coxinha',receita=picked==='All of them'?'Coxinha':picked;
 let rh=el('div','quiz-result-head');let photo=el('img','quiz-result-photo');photo.src='assets/'+questionBank.find(q=>q.id==='receita').photos[answers.receita===6?0:(answers.receita??0)];photo.alt='';let rt=el('div');rt.append(el('p','eyebrow','YOUR PROFILE · PERSONALIZED PLAN'),el('h2','quiz-result-title',profileFor(answers)));rh.append(photo,rt);root.append(rh,el('p','quiz-lead','Your three-step starting plan.'));
 root.classList.add('quiz-result');
 if(quizMode===9){
  const diagnoses=['Master the preparation','Manage costs and waste','Set a selling price','Find your first customers','Make consistent batches'];
  const tips=['Start with your chosen recipe and check texture and yield.','Try a small batch and record your costs.','Use actual costs to calculate pricing and margin.','Explore interest with people you know and your chosen channel.','Weigh each piece and check the finish.'];
  const d=el('div','quiz-diagnosis');d.append(el('p','eyebrow','YOUR MAIN CHALLENGE'),el('strong','',diagnoses[answers.desafio]||'Organize your first batch'),el('p','',tips[answers.desafio]||'Start with a test batch.'));root.append(d);
 }
 const active=true;
 if(active&&answers.duvida!==5&&!notNow&&priceComparison(answers)){
  const comparison=el('div','comparison quiz-value-break quiz-break-top');comparison.append(el('p','eyebrow','PLAN YOUR COSTS'),el('strong','','Set a price based on your own costs'),el('p','','An order price is revenue, not profit. Use the local calculator before deciding what to charge.'));
  root.append(comparison);
 }
 let plan=el('div','quiz-plan');
 let when=['today','this week','this month','when you are ready'][answers.prazo]||'when you are ready';
 let action=['Make a small batch and check the dough and filling.','Record ingredients, yield and possible waste before making a bigger batch.','Record costs, packaging, sale price and margin separately.','Have a small tasting and collect feedback before promoting your snacks.','Weigh five pieces from one batch to check for consistent sizes.'][answers.desafio]||'Try a small batch.';
 let audience=['Ask friends and family for feedback.','Share a small tasting with neighbors and acquaintances.','Make a sample box and plan the number of pieces per party.','Share test-batch photos on Instagram or WhatsApp and talk to interested people.','Explore whether your existing customers want these snacks.'][answers.publico]||(answers.meta===3?'Ask existing customers if they want new options.':answers.meta===2?'Make a test batch and talk with potential customers.':'Share a small tasting with people who already know you.');
 if(answers.canal!==undefined&&!ownFamily){
  const channelTips=['Show photos of your test batch to interested WhatsApp contacts.','Post test-batch photos on Instagram and invite feedback.','Validate demand before spending on ads and compare sale cost with your margin.','Explore local partnerships and estimate promotional costs before committing.','Ask people who enjoyed your test batch for referrals.','Share a tasting with people close to you and observe interest.'];
  audience=channelTips[answers.canal]||audience;
 }
 if(ownFamily)audience='Plan how many pieces to serve at your family celebration and ask for feedback.';
 const steps=[['1 · Learn your recipe', 'Start with '+receita.toLowerCase()+' '+when+'. '+(answers.experiencia===0?'Try a small batch to build confidence.':'Pay attention to texture and make consistent portions.')],['2 · Practice your biggest challenge',action],['3 · Put it into practice',audience]];
 steps.forEach(([title,desc],i)=>{let row=el('div','quiz-plan-step');let number=el('span','quiz-plan-number',String(i+1));number.setAttribute('aria-hidden','true');let copy=el('div','quiz-plan-copy');copy.append(el('b','',title.replace(/^\d · /,'')),el('p','',desc));row.append(number,copy);plan.append(row);});root.append(plan);
 if(answers.experiencia===0||answers.experiencia===1){
  const home=el('div','quiz-home-tip');const cover=el('img');cover.src='assets/ingredientes-poster.jpg';cover.alt='Ingredients laid out for preparation';const copy=el('div');copy.append(el('strong','','Start small, in your own kitchen'),el('p','','Gather your kitchen equipment and local ingredients. Test a batch and use the costing sheet. Before selling, check state and local food rules: meat fillings may require a licensed commercial kitchen.'));home.append(cover,copy);root.append(home);
 }
 if(answers.duvida===5){
   root.append(el('p','quiz-privacy','Your plan is here. Come back whenever you like.'));
   root.append(button('Back to the site','btn full',()=>quiz.close()));
   const nav=el('div','quiz-bottom');nav.append(button('Review last answer','',()=>{idx=questions.length-1;screen='questions';paint()}),button('Restart quiz','',()=>resetQuiz(quizMode)));root.append(nav);return;
 }
 
 if(!notNow){
 const offer=el('div','quiz-result-offer');offer.append(el('p','eyebrow','LEARN IN YOUR OWN KITCHEN'),el('strong','','Brazilian Party Snacks'),el('p','','Learn to prepare, freeze and price Brazilian party snacks.'));
 const feats=el('div','quiz-offer-features');['7 planned lessons + PDF','Cost worksheet planned','Online course','One-time planned price'].forEach(x=>feats.append(el('span','','✓ '+x)));offer.append(feats,el('p','cert-result-note','✓ '+"A digital course completion certificate with no expiration date is planned; issuance criteria will be confirmed before sales begin."));
 if(active){
  let box=el('div','quiz-price-row'),priceCaption=el('div','quiz-price-caption');priceCaption.append(el('span','','NEW YEAR OFFER · ENGLISH PREVIEW'),el('small','','Planned one-time price'));const resultAnchor=el('div','quiz-anchor');resultAnchor.append(el('span','','Planned regular price'),el('del','','$99.90'),el('span','quiz-intro-off','70% OFF'));priceCaption.append(resultAnchor);box.append(priceCaption,el('strong','',fmt(price)));offer.append(box,el('p','quiz-discount-savings','Save $70.00'),el('small','quiz-offer-clarity','Proposed future regular price, not a previously charged price. New Year pricing and checkout are pending confirmation.'));
  offer.append(el('p','quiz-pay-caption','Full English edition planned · Not on sale yet'));
  offer.append(el('small','quiz-offer-clarity','Ingredients and equipment sold separately. Full English course materials, access, checkout, refunds and English support are not yet confirmed.'));
 }
 if(answers.oferta===1)offer.append(el('small','quiz-offer-clarity','Planned topics: coxinha, empada, beef croquettes, esfirra, Brazilian sausage rolls, mini potato rolls and freezing.'));
 root.append(offer);
 const actionBar=el('div','quiz-result-actions');
 const cta=button(active?'Get New Year offer · $29.90':'Explore the course','btn full quiz-buy-primary',()=>{trackQuiz('quiz_offer_click');goToCourseOffer();});actionBar.append(cta);
 if(active)actionBar.append(el('small','quiz-checkout-note','Go straight to the full course offer.'));
 dock.append(actionBar);dock.hidden=false;
 }else{
  const pause=el('div','quiz-no-pressure');pause.append(el('strong','','Your plan is free, with no commitment.'),el('p','','Start with the sample worksheet and come back when it makes sense for you.'));root.append(pause);
  const download=el('a','btn full quiz-buy-primary','Download my free worksheet');download.href='assets/costing-worksheet-100.pdf';download.download='Dgustar-costing-worksheet-100.pdf';download.addEventListener('click',()=>trackQuiz('quiz_sample_download'));dock.append(download,el('small','quiz-dock-note','No sign-up or payment required.'));dock.hidden=false;
 }
 const voice=el('div','quiz-proof-voice');const voicePic=el('img');voicePic.src='assets/comentario-delicia.jpg';voicePic.alt='Always delicious options! Worth trying! Everything is delicious.';const voiceCaption=el('small','','Real shop Instagram comment, translated from Portuguese · not a course review.');voice.append(el('b','','What Dgustar shop followers say'),voicePic,el('p','','English translation: Always delicious options! Worth trying! Everything is delicious.'),voiceCaption);root.append(voice);
 const leadGift=el('div','quiz-lead-gift');
 const giftText=el('div','quiz-gift-text');giftText.append(el('p','eyebrow','FREE SAMPLE'),el('strong','','100-piece costing worksheet'),el('small','','See how to calculate unit cost, sale price and margin for an example batch of 100.'));
 const giftLink=el('a','quiz-gift-download','Download PDF worksheet');giftLink.href='assets/costing-worksheet-100.pdf';giftLink.setAttribute('download','Dgustar-costing-worksheet-100.pdf');giftLink.addEventListener('click',()=>trackQuiz('quiz_sample_download'));leadGift.append(giftText,giftLink);root.append(leadGift);
 const touch=el('div','quiz-contact-panel');touch.append(el('strong','','Want to ask a question first?'));
 let wa=el('a','quiz-whatsapp','Message course staff on WhatsApp (English support pending)');wa.href=courseWhatsApp;wa.target='_blank';wa.rel='noopener noreferrer';wa.addEventListener('click',()=>trackQuiz('quiz_whatsapp_click'));touch.append(wa);
 let email=el('details','quiz-email-details');let sum=el('summary','','Request the worksheet by email');email.append(sum);
 let form=el('form','quiz-email-form');let label=el('label','','Your email');label.htmlFor='quiz-lead-email';
 let input=el('input');input.id='quiz-lead-email';input.type='email';input.name='email';input.autocomplete='email';input.placeholder='you@example.com';input.required=true;input.maxLength=180;
 let consent=el('label','quiz-email-consent'),check=el('input');check.type='checkbox';check.required=true;check.name='consent';consent.append(check,el('span','','I would like to receive the sample worksheet and course information by email.'));
 let submit=el('button','quiz-email-send','Request worksheet and information');submit.type='submit';
 let explain=el('p','quiz-contact-note','This preview opens your email app so you can send the request. This page does not save your details; English support is pending.');
 let status=el('p','quiz-email-status');status.setAttribute('role','status');status.hidden=true;
 form.append(label,input,consent,submit,explain,status);
 form.addEventListener('submit',e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const mail=encodeURIComponent('Hello! I took the Dgustar quiz and would like the sample pricing worksheet and information about the planned full English Brazilian Party Snacks course. My reply email is: '+input.value.trim());
   const href='mailto:dgustravg@gmail.com?subject='+encodeURIComponent('Sample worksheet and Brazilian party snacks course')+'&body='+mail;
   trackQuiz('quiz_email_intent');status.hidden=false;status.textContent='Check and send the message in your email app. No information was saved on this page.';
   location.href=href;
 });
 email.append(form);touch.append(email,el('p','quiz-contact-note','No sign-up required. No answers are sent automatically.'));root.append(touch);
 let nav=el('div','quiz-bottom');nav.append(button('Review last answer','',()=>{idx=questions.length-1;screen='questions';paint()}),button('Restart quiz','',()=>resetQuiz(quizMode)));root.append(nav);
}
function goToCourseOffer(){
 quiz.close();document.body.classList.remove('direct-quiz-route');
 const url=new URL(location.href);url.searchParams.delete('quiz');url.hash='offer-price-card';
 history.replaceState(history.state,'',url.href);
 const target=document.querySelector('#offer-price-card');
 if(target){target.scrollIntoView({behavior:'smooth',block:'start'});}
}
document.querySelectorAll('[data-quiz]').forEach(b=>b.addEventListener('click',()=>openQuiz(9)));
const quizParam=new URLSearchParams(location.search).get('quiz');
if(['1','5','7','9','10'].includes(quizParam)){document.body.classList.add('direct-quiz-route');requestAnimationFrame(()=>openQuiz(quizParam==='10'?10:quizParam==='5'?5:quizParam==='7'?7:9));}
document.querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{returnToQuiz=false;updateTotal();checkout.showModal()}));
checkout.addEventListener('close',()=>{if(returnToQuiz){returnToQuiz=false;quiz.showModal();focusHeading(body);}});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
const total=document.querySelector('#total');function updateTotal(){total.textContent=fmt(price)}

/* Três fotos completas. Carrossel nativo com snap, toque, botões e teclado. */
const stageTrack=document.querySelector('#compare-track');
if(stageTrack){
  const stageBtns=[...document.querySelectorAll('[data-stage]')];
  const prev=document.querySelector('#stage-prev'),next=document.querySelector('#stage-next'),count=document.querySelector('#stage-count');
  let active=2,frame=0,drag=null;
  function render(i){
    active=Math.max(0,Math.min(2,i));
    stageBtns.forEach((b,k)=>{b.classList.toggle('is-selected',k===active);b.setAttribute('aria-pressed',String(k===active))});
    prev.disabled=active===0;next.disabled=active===2;count.textContent=(active+1)+' of 3';
  }
  function gotoStage(i,instant=false){
    const target=Math.max(0,Math.min(2,i));
    stageTrack.scrollTo({left:target*stageTrack.clientWidth,behavior:'auto'});
    render(target);
  }
  stageBtns.forEach((b,i)=>b.addEventListener('click',()=>gotoStage(i)));
  prev.addEventListener('click',()=>gotoStage(active-1));next.addEventListener('click',()=>gotoStage(active+1));
  stageTrack.addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(stageTrack.clientWidth)render(Math.round(stageTrack.scrollLeft/stageTrack.clientWidth))})},{passive:true});
  stageTrack.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='Home'||e.key==='End'){e.preventDefault();gotoStage(e.key==='Home'?0:e.key==='End'?2:active+(e.key==='ArrowRight'?1:-1))}});
  stageTrack.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,start:stageTrack.scrollLeft};stageTrack.classList.add('is-dragging');stageTrack.setPointerCapture(e.pointerId)});
  stageTrack.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;stageTrack.scrollLeft=drag.start+drag.x-e.clientX});
  const endDrag=e=>{if(!drag||drag.id!==e.pointerId)return;drag=null;stageTrack.classList.remove('is-dragging');gotoStage(Math.round(stageTrack.scrollLeft/stageTrack.clientWidth))};
  stageTrack.addEventListener('pointerup',endDrag);stageTrack.addEventListener('pointercancel',endDrag);
  const resize=new ResizeObserver(()=>gotoStage(active,true));resize.observe(stageTrack);
  requestAnimationFrame(()=>gotoStage(2,true));
}
const ribbonPause=document.querySelector('#ribbon-pause'),ribbonTrack=document.querySelector('#proof-track');
if(ribbonPause&&ribbonTrack){ribbonPause.addEventListener('click',()=>{let paused=ribbonTrack.classList.toggle('is-paused');ribbonPause.setAttribute('aria-pressed',String(paused));ribbonPause.setAttribute('aria-label',paused?'Resume highlights':'Pause highlights');ribbonPause.textContent=paused?'▶':'Ⅱ';});}

