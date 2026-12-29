const quiz=document.querySelector('#quiz'),checkout=document.querySelector('#checkout'),body=document.querySelector('#quiz-body'),dock=document.querySelector('#quiz-dock');
const price=47.90;
const fmt=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const el=(tag,className,text)=>{let n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;};
const button=(label,className,fn)=>{let b=el('button',className,label);b.type='button';b.addEventListener('click',fn);return b;};
const questionBank=[
 {id:'meta',tema:'Seu objetivo',pergunta:'O que você quer conquistar com os salgados?',opcoes:['Uma renda extra','Trabalhar em casa','Ter meu próprio negócio','Aumentar minhas vendas','Fazer para minha família'],icons:['💰','🏠','🚀','📈','❤️']},
 {id:'experiencia',tema:'Sua experiência',pergunta:'Qual é sua experiência hoje?',opcoes:['Estou começando do zero','Já faço alguns salgados','Já vendo por encomenda','Já tenho um negócio de alimentação'],icons:['🌱','🍴','📦','🏪']},
 {id:'renda',tema:'Seu objetivo financeiro',extra:true,pergunta:'Se quiser vender, qual renda extra faria diferença no seu mês?',opcoes:['Até R$ 500','De R$ 500 a R$ 1.000','Acima de R$ 1.000 até R$ 2.000','Mais de R$ 2.000','Ainda não defini','Não pretendo vender ou prefiro não responder']},
 {id:'desafio',tema:'O que falta para começar',pergunta:'O que mais impede você de começar ou vender mais?',opcoes:['Não sei preparar as receitas','Tenho medo de perder dinheiro','Não sei quanto cobrar','Não sei como conquistar clientes','Não consigo padronizar meus salgados'],icons:['🍳','🛒','🧮','📲','⚖️']},
 {id:'tecnica',tema:'Sua técnica',extra:true,pergunta:'Qual detalhe do preparo você mais quer dominar?',opcoes:['Acertar o ponto da massa','Evitar que os salgados abram na fritura','Preparar recheios saborosos','Congelar os salgados','Modelar unidades do mesmo tamanho']},
 {id:'receita',tema:'Sua primeira aula',pergunta:'Qual salgado você quer aprender primeiro?',opcoes:['Coxinha','Empada','Croquete de carne','Esfirra','Enroladinho de calabresa','Mini pão de batata','Todos'],photos:['dg-coxinha.jpg','empada.jpg','croquete.jpg','esfiha.jpg','enroladinho.jpg','pao-batata.jpg','dg-cento-pronto.jpg']},
 {id:'publico',tema:'Sua primeira encomenda',pergunta:'Para quem você faria seus primeiros salgados?',opcoes:['Família e amigos','Vizinhos e conhecidos','Festas e aniversários','Clientes pelo Instagram e WhatsApp','Meus clientes atuais'],icons:['👨‍👩‍👧','🤝','🎉','📱','🛍️']},
 {id:'cento',tema:'O preço na sua região',pergunta:'Quanto custa um cento de salgados na sua cidade?',opcoes:['Menos de R$ 50','R$ 50 a R$ 70','R$ 71 a R$ 100','Mais de R$ 100','Não sei ainda'],note:'Sua resposta ajuda a comparar o investimento no curso com o preço que as pessoas pagam na sua região.'},
 {id:'prazo',tema:'Seu próximo passo',pergunta:'Quando você gostaria de começar?',opcoes:['Hoje','Nesta semana','Neste mês','Estou apenas pesquisando'],icons:['⚡','📅','🗓️','🔎']},
 {id:'duvida',tema:'Antes de decidir',extra:true,pergunta:'O que você gostaria de fazer depois de ver seu plano?',opcoes:['Quero conhecer a inscrição','Quero ver as aulas','Quero conferir os bônus','Quero saber como acessar','Quero tirar uma dúvida','Quero só meu plano gratuito']}
];
questionBank.push(
 {id:'canal',tema:'Como divulgar',pergunta:'Qual canal você já usa ou gostaria de usar para vender?',opcoes:['WhatsApp e grupos da minha cidade','Instagram e redes sociais','Anúncios e tráfego pago','Parcerias e influenciadores','Indicação de amigos e clientes','Ainda não sei como conseguir clientes','Quero aprender apenas para consumo próprio'],icons:['📱','📸','📣','🤝','🗣️','💡','🏠']},
 {id:'oferta',tema:'Seu investimento',pergunta:'Essa oferta cabe no seu orçamento hoje?',opcoes:['Sim, quero aproveitar','Quero conhecer melhor o conteúdo','Hoje não cabe no meu orçamento'],icons:['✓','🔎','🌱']}
);
questionBank.push({id:"certificado",tema:"Certificado de conclusão",pergunta:"Um certificado de conclusão vitalício faria você se sentir mais preparado(a) para apresentar seu conhecimento e buscar renda extra?",opcoes:["Sim, ajudaria a apresentar meu aprendizado", "Sim, seria uma conquista pessoal", "Talvez, quero conhecer melhor", "Prefiro focar nas habilidades práticas"],icons:["✓","★","?","🍴"]});
const shortOrder=['meta','receita','experiencia','desafio','cento','certificado'];
const standardOrder=['meta','receita','experiencia','desafio','publico','cento','prazo','certificado'];
const nineOrder=['meta','receita','experiencia','desafio','publico','canal','cento','prazo','certificado','oferta'];
function selectQuestions(mode){return mode===10?questionBank.filter(q=>!['canal','oferta'].includes(q.id)):(mode===5?shortOrder:mode===9?nineOrder:standardOrder).map(id=>questionBank.find(q=>q.id===id));}
let quizMode=9,questions=selectQuestions(9),answers={},idx=0,screen='welcome',bridgePassed=false,returnToQuiz=false;
const courseWhatsApp='https://wa.me/5598985838710?text='+encodeURIComponent('Olá! Fiz o quiz da Dgustar Cursos e gostaria de conversar sobre o curso Salgados de Festa da Loja.');
function trackQuiz(event,details={}){
 // Local, consent-neutral event queue for a future approved measurement integration.
 // No contact, answer text, purchase claim or network request is sent.
 (window.dataLayer=window.dataLayer||[]).push({event,quiz_version:'dgustar-v7-cert',quiz_length:questions.length,...details});
}
function focusHeading(root){const h=root.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}body.scrollTop=0;}
function resetQuiz(mode=quizMode){quizMode=mode;questions=selectQuestions(mode);answers={};idx=0;bridgePassed=false;screen='welcome';paint();}
function openQuiz(mode=9){if(quizMode!==mode||!body.firstElementChild)resetQuiz(mode);if(!quiz.open)quiz.showModal();focusHeading(body);}
function quizNav(root,back){let n=el('div','quiz-bottom');if(back)n.append(button('‹ Voltar','',back));else n.append(el('span','',''));n.append(button('Recomeçar','',()=>resetQuiz(quizMode)));root.append(n);}
function meter(root,label,count){
 let progress=el('div','quiz-progress');progress.append(el('span','',label),el('span','quiz-step-label',(idx===questions.length-1?'Última · ':'')+count));root.append(progress);
 let bar=el('div','quiz-segments');bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',String(questions.length));bar.setAttribute('aria-valuenow',String(idx));bar.setAttribute('aria-label','Perguntas respondidas');
 for(let i=0;i<questions.length;i++){let seg=el('span',i<idx?'done':i===idx?'current':'');seg.setAttribute('aria-hidden','true');bar.append(seg);}root.append(bar);
}
function welcome(root){
 root.classList.add('quiz-welcome','quiz-minimal-welcome');
 const intro=el('div','quiz-minimal-intro');intro.append(el('p','eyebrow','SEU PLANO GRATUITO'));
 const title=el('h2','quiz-welcome-title');title.append(document.createTextNode('Descubra seu caminho para '),el('span','quiz-headline-accent','vender salgados de festa.'));intro.append(title);
 intro.append(el('p','quiz-lead','Responda '+questions.length+' perguntas rápidas e receba um plano de 3 passos para começar na sua cozinha, aprender o preparo e saber quanto cobrar.'));root.append(intro);
 if(window.DgustarGoals){const slot=el('div','goal-slot quiz-goal-slot');root.append(slot);window.DgustarGoals.mount(slot,{context:'quiz'});}
 const proof=el('div','quiz-minimal-proof');const faces=el('div','quiz-food-circles');faces.setAttribute('aria-label','Fotos reais dos salgados da Dgustar');
 [['dg-coxinha.jpg','Coxinha de frango'],['dg-variedade.jpg','Salgados variados'],['dg-recheio-carne.jpg','Salgado de carne'],['dg-minis.jpg','Mini salgados em preparo'],['dg-cento-pronto.jpg','Mini salgados prontos']].forEach(([src,alt])=>{const i=el('img');i.src='assets/'+src;i.alt=alt;faces.append(i)});
 proof.append(faces,el('strong','','Mais de 9.700 salgados vendidos'),el('small','','Registros da loja Dgustar · setembro a 10/12/2026.'));root.append(proof);
 const cta=button('Quero descobrir meu plano grátis','btn full quiz-start-primary',()=>{screen='questions';idx=0;trackQuiz('quiz_start',{questions:questions.length});paint()});
 dock.append(cta,el('small','quiz-dock-note',questions.length+' perguntas · Sem cadastro obrigatório.'));dock.hidden=false;
}
function interstitial(root){
 meter(root,'Seu próximo passo',idx+' de '+questions.length);
 const pic=el('img','quiz-bridge-photo');pic.src='assets/dg-empanados.jpg';pic.alt='Salgados empanados em lote';let alreadyBusiness=answers.experiencia>=2||answers.meta===3;
 const title=answers.meta===4?'Prepare as festas da sua família do seu jeito.':alreadyBusiness?'Organize a produção para vender com mais segurança.':'Você não precisa começar com uma loja.';
 const text=answers.meta===4?'Aprenda receitas e porções para preparar uma festa especial.':alreadyBusiness?'Padronizar receitas, calcular rendimento e conhecer seus custos ajuda a decidir o que produzir.':'Pode testar suas primeiras receitas na própria cozinha, aprender o rendimento e decidir o próximo passo com mais segurança.';
 root.append(pic,el('p','eyebrow','COMECE PEQUENO'),el('h2','',title),el('p','quiz-lead',text));
 root.append(button('Continuar meu quiz','btn full',()=>{bridgePassed=true;screen='questions';paint()}));quizNav(root,()=>{idx=Math.max(0,idx-1);screen='questions';paint()});
}
function questionContext(root,q){
 if(q.id==='certificado'){
 const card=el('div','q-context q-cert-card');const im=el('img');im.src='assets/certificado-modelo.svg';im.alt="PRÉVIA · NÃO EMITIDO";const copy=el('div');copy.append(el('b','',"Certificado vitalício previsto"),el('p','',"Um registro do seu aprendizado, sem prazo de validade após a emissão."));card.append(im,copy);root.append(card);
 }
 if(quizMode!==9)return;
 if(q.id==='publico'){
  const card=el('div','q-context q-proof-card');const stats=el('div','q-proof-stats');
  [['9.700+','salgados vendidos'],['5+ anos','de mercado']].forEach(([n,t])=>{const c=el('div');c.append(el('strong','',n),el('small','',t));stats.append(c)});
  card.append(stats,el('b','','Experiência real, aplicada na prática.'),el('small','','Vendas da loja Dgustar · setembro a 10/12/2026. Não são resultados de alunos.'));root.append(card);
 }
 if(q.id==='canal'){
  const card=el('div','q-context q-channel-card');const im=el('img');im.src='assets/dg-cento-pronto.jpg';im.alt='Mini salgados preparados pela Dgustar';const t=el('div');t.append(el('b','','Aprender o preparo é o primeiro passo.'),el('p','','O próximo é fazer as pessoas conhecerem seus salgados. Vamos personalizar seu plano de divulgação.'));card.append(im,t);root.append(card);
 }
 if(q.id==='prazo'){
  const card=el('div','q-context q-timeline-card');const items=answers.meta===4||answers.canal===6?[['Conheça','a receita'],['Pratique','um lote'],['Planeje','a festa']]:[['Conheça','os preparos'],['Pratique','um lote'],['Planeje','a encomenda']];
  items.forEach(([a,b])=>{const n=el('div');n.append(el('strong','',a),el('small','',b));card.append(n)});root.append(card);
 }
 if(q.id==='oferta'){
  const active=Date.now()<promoDeadline;const card=el('div','q-context q-price-card');card.append(el('p','eyebrow','SALGADOS DE FESTA DA LOJA'));
  if(active){const was=el('div','q-price-was');was.append(el('span','','Preço regular previsto'),el('s','','R$ 199,00'));card.append(was,el('span','quiz-intro-off','76% OFF'),el('strong','q-price-main',fmt(price)),el('small','q-price-deadline','Pagamento único · Até 31/12/2026'));}
  else card.append(el('strong','q-price-main','Nova oferta em breve'),el('small','q-price-deadline','A promoção de virada de ano foi encerrada.'));
  const benefits=el('div','q-price-benefits');['7 aulas práticas + PDF','Planilha automatizada','Curso online'].forEach(t=>benefits.append(el('span','','✓ '+t)));benefits.append(el('span','','✓ '+"Certificado vitalício previsto"));if(active)card.append(el('p','quiz-discount-savings','Economia de R$ 151,10'));card.append(benefits,el('small','q-price-cost','Ingredientes e utensílios adquiridos à parte.'));root.append(card);
 }
}
function paint(){
 body.replaceChildren();dock.replaceChildren();dock.hidden=true;quiz.dataset.screen=screen;let root=el('div','quizbody quiz-v2');body.append(root);
 if(screen==='welcome'){welcome(root);focusHeading(root);return;}
 if(screen==='bridge'){interstitial(root);focusHeading(root);return;}
 if(idx>=questions.length){screen='result';result(root);focusHeading(root);return;}
 let q=questions[idx];
 if(q.id==='certificado'&&(answers.meta===4||answers.canal===6))q={...q,pergunta:"Um certificado de conclusão vitalício seria importante para registrar seu aprendizado?"};
 if(q.id==='oferta'&&Date.now()>=promoDeadline)q={...q,pergunta:'Você gostaria de conhecer o curso quando houver uma nova oferta?',opcoes:['Sim, quero conhecer a próxima oferta','Quero conhecer melhor o conteúdo','Quero apenas meu plano gratuito']};
 root.classList.add('quiz-question');meter(root,q.tema,idx+1+' de '+questions.length);questionContext(root,q);root.append(el('h2','',q.pergunta),el('p','quiz-select-hint','Escolha uma opção para continuar.'));trackQuiz('quiz_question_view',{question:idx+1,total:questions.length});if(q.note)root.append(el('p','quiz-question-note',q.note));
 if((q.id==='publico'||q.id==='cento'||q.id==='tecnica')&&idx>0&&questions[idx-1].id==='desafio'){
  let hint=answers.meta===4?'Vamos planejar o primeiro teste para a festa da família.':answers.experiencia>=2?'Um preço bem definido começa pelo custo real de cada lote.':'Você pode começar com um lote de teste na própria cozinha.';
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
 root.append(opts);if(q.photos)root.append(el('p','quiz-privacy','Coxinha e minis: fotos da Dgustar. Demais imagens: referências dos formatos.'));
 quizNav(root,()=>{if(idx===0){screen='welcome';paint();return;}idx--;paint()});focusHeading(root);
}
function profileFor(a){
 if(a.meta===4||a.canal===6)return 'Festas em família';
 if(a.experiencia>=2||a.meta===3)return 'Empreendedor em evolução';
 if(a.experiencia===1)return 'Pronto para evoluir';
 return 'Empreendedor iniciante';
}
function priceComparison(a){return [1,2,3].includes(a.cento);}
function result(root){
 let ownFamily=answers.meta===4||answers.canal===6;
 const notNow=answers.oferta===2;
 let picked=questionBank.find(q=>q.id==='receita').opcoes[answers.receita]||'Coxinha',receita=picked==='Todos'?'Coxinha':picked;
 let rh=el('div','quiz-result-head');let photo=el('img','quiz-result-photo');photo.src='assets/'+questionBank.find(q=>q.id==='receita').photos[answers.receita===6?0:(answers.receita??0)];photo.alt='';let rt=el('div');rt.append(el('p','eyebrow','SEU PERFIL · PLANO PERSONALIZADO'),el('h2','quiz-result-title',profileFor(answers)));rh.append(photo,rt);root.append(rh,el('p','quiz-lead','Seu caminho para começar, em três passos.'));
 root.classList.add('quiz-result');
 if(quizMode===9){
  const diagnoses=['Dominar o preparo','Controlar custos e perdas','Definir o preço de venda','Encontrar os primeiros clientes','Padronizar a produção'];
  const tips=['Comece pela receita que escolheu e confira o ponto e o rendimento.','Faça um teste em pequena quantidade e registre seus custos.','Use custos reais para calcular o preço e a margem.','Teste a procura com pessoas que já conhece e o canal que selecionou.','Pese as unidades de um lote e confira o acabamento.'];
  const d=el('div','quiz-diagnosis');d.append(el('p','eyebrow','SEU PRINCIPAL DESAFIO'),el('strong','',diagnoses[answers.desafio]||'Organizar seu primeiro preparo'),el('p','',tips[answers.desafio]||'Comece com um teste.'));root.append(d);
 }
 const active=Date.now()<promoDeadline;
 if(active&&answers.duvida!==5&&!notNow&&priceComparison(answers)){
  const comparison=el('div','comparison quiz-value-break quiz-break-top');comparison.append(el('p','eyebrow','OLHE A DIFERENÇA'),el('strong','','Seu investimento é menor que uma encomenda.'),el('p','','Pela faixa de preço que você informou, aprender custa menos do que encomendar. Ingredientes adquiridos à parte.'));
  root.append(comparison);
 }
 let plan=el('div','quiz-plan');
 let when=['hoje','nesta semana','neste mês','quando estiver pronto'][answers.prazo]||'quando estiver pronto';
 let action=['Faça um lote pequeno e confira o ponto da massa e do recheio.','Anote os ingredientes, o rendimento e as possíveis perdas antes de aumentar o lote.','Registre custos, embalagem, preço de venda e margem separadamente.','Crie uma pequena degustação e peça opinião antes de divulgar.','Pese cinco unidades do mesmo lote para buscar um tamanho uniforme.'][answers.desafio]||'Teste um lote pequeno.';
 let audience=['Peça opiniões a amigos e familiares.','Ofereça uma pequena degustação aos vizinhos e conhecidos.','Monte uma caixa de demonstração e planeje quantas unidades servir por festa.','Mostre fotos do teste no WhatsApp ou Instagram e converse com quem se interessar.','Avalie a demanda de seus clientes atuais por salgados.'][answers.publico]||(answers.meta===3?'Veja se seus clientes atuais têm interesse em novas opções.':answers.meta===2?'Teste um lote e converse com possíveis clientes.':'Ofereça uma pequena degustação a quem já conhece você.');
 if(answers.canal!==undefined&&!ownFamily){
  const channelTips=['Mostre fotos de um lote de teste a contatos interessados pelo WhatsApp.','Publique fotos de seu teste no Instagram e peça opiniões.','Valide pedidos reais antes de gastar em anúncios; compare custo por venda com sua margem.','Procure parcerias locais e avalie o custo de divulgação antes de fechar um acordo.','Peça indicação a pessoas que gostaram do seu lote de teste.','Comece com uma degustação para pessoas próximas e observe o interesse.'];
  audience=channelTips[answers.canal]||audience;
 }
 if(ownFamily)audience='Planeje as porções para a festa da família e peça opiniões sobre o sabor.';
 const steps=[['1 · Aprenda sua receita', 'Comece com '+receita.toLowerCase()+' '+when+'. '+(answers.experiencia===0?'Faça um lote pequeno para ganhar confiança.':'Observe os pontos e padronize o acabamento.')],['2 · Resolva seu maior desafio',action],['3 · Coloque em prática',audience]];
 steps.forEach(([title,desc],i)=>{let row=el('div','quiz-plan-step');let number=el('span','quiz-plan-number',String(i+1));number.setAttribute('aria-hidden','true');let copy=el('div','quiz-plan-copy');copy.append(el('b','',title.replace(/^\d · /,'')),el('p','',desc));row.append(number,copy);plan.append(row);});root.append(plan);
 if(answers.experiencia===0||answers.experiencia===1){
  const home=el('div','quiz-home-tip');const cover=el('img');cover.src='assets/ingredientes-poster.jpg';cover.alt='Ingredientes organizados para preparo';const copy=el('div');copy.append(el('strong','','Comece pequeno, na sua cozinha'),el('p','','Separe fogão, panela, tigela e ingredientes da sua região. Teste um lote e use a ficha de custos. Para vender, confira as exigências sanitárias locais.'));home.append(cover,copy);root.append(home);
 }
 if(answers.duvida===5){
   root.append(el('p','quiz-privacy','Seu plano já está aqui. Fique à vontade para voltar quando quiser.'));
   root.append(button('Voltar ao site','btn full',()=>quiz.close()));
   const nav=el('div','quiz-bottom');nav.append(button('Rever última resposta','',()=>{idx=questions.length-1;screen='questions';paint()}),button('Refazer quiz','',()=>resetQuiz(quizMode)));root.append(nav);return;
 }
 
 if(!notNow){
 const offer=el('div','quiz-result-offer');offer.append(el('p','eyebrow','APRENDA NA SUA COZINHA'),el('strong','','Salgados de Festa da Loja'),el('p','','Aprenda a preparar, congelar e precificar seus salgados.'));
 const feats=el('div','quiz-offer-features');['7 aulas + PDF','Planilha inclusa','Curso online','Pagamento único'].forEach(x=>feats.append(el('span','','✓ '+x)));offer.append(feats,el('p','cert-result-note','✓ '+"Certificado digital de conclusão vitalício previsto; os critérios de emissão serão confirmados antes da venda."));
 if(active){
  let box=el('div','quiz-price-row'),priceCaption=el('div','quiz-price-caption');priceCaption.append(el('span','','OFERTA DE VIRADA DE ANO'));const resultAnchor=el('div','quiz-anchor');resultAnchor.append(el('span','','Preço regular previsto'),el('del','','R$ 199,00'),el('span','quiz-intro-off','76% OFF'));priceCaption.append(resultAnchor);box.append(priceCaption,el('strong','',fmt(price)));offer.append(box,el('p','quiz-discount-savings','Economia de R$ 151,10'));
  offer.append(el('p','quiz-pay-caption','Pagamento único · Oferta até 31/12/2026'));
  offer.append(el('small','quiz-offer-clarity','Ingredientes e utensílios adquiridos à parte. Prévia privada: prazo de acesso, garantia e suporte pendentes de confirmação.'));
 }
 if(answers.oferta===1)offer.append(el('small','quiz-offer-clarity','Conteúdo: coxinha, empada, croquete de carne, esfirra, enroladinho de calabresa, mini pão de batata e congelamento.'));
 root.append(offer);
 const actionBar=el('div','quiz-result-actions');
 const cta=button(active?'Aproveitar oferta · R$ 47,90':'Conhecer o curso','btn full quiz-buy-primary',()=>{trackQuiz('quiz_offer_click');goToCourseOffer();});actionBar.append(cta);
 if(active)actionBar.append(el('small','quiz-checkout-note','Você vai direto para a oferta completa.'));
 dock.append(actionBar);dock.hidden=false;
 }else{
  const pause=el('div','quiz-no-pressure');pause.append(el('strong','','Seu plano é gratuito, sem compromisso.'),el('p','','Comece pela ficha demonstrativa e volte quando fizer sentido para você.'));root.append(pause);
  const download=el('a','btn full quiz-buy-primary','Baixar minha ficha gratuita');download.href='assets/ficha-demonstrativa-cento.pdf';download.download='Dgustar-ficha-demonstrativa-cento.pdf';download.addEventListener('click',()=>trackQuiz('quiz_sample_download'));dock.append(download,el('small','quiz-dock-note','Sem cadastro obrigatório ou cobrança.'));dock.hidden=false;
 }
 const voice=el('div','quiz-proof-voice');const voicePic=el('img');voicePic.src='assets/comentario-delicia.jpg';voicePic.alt='Sempre tem opções deliciosas! Vale a pena provar! Tudo uma delícia 😋';const voiceCaption=el('small','','Comentário real no Instagram da loja · não é avaliação do curso.');voice.append(el('b','','Quem acompanha a Dgustar'),voicePic,voiceCaption);root.append(voice);
 const leadGift=el('div','quiz-lead-gift');
 const giftText=el('div','quiz-gift-text');giftText.append(el('p','eyebrow','MATERIAL GRATUITO'),el('strong','','Ficha demonstrativa do cento'),el('small','','Veja como calcular custo unitário, preço de venda e margem com um exemplo de 100 unidades.'));
 const giftLink=el('a','quiz-gift-download','Baixar ficha em PDF');giftLink.href='assets/ficha-demonstrativa-cento.pdf';giftLink.setAttribute('download','Dgustar-ficha-demonstrativa-cento.pdf');giftLink.addEventListener('click',()=>trackQuiz('quiz_sample_download'));leadGift.append(giftText,giftLink);root.append(leadGift);
 const touch=el('div','quiz-contact-panel');touch.append(el('strong','','Prefere tirar dúvidas antes?'));
 let wa=el('a','quiz-whatsapp','Conversar pelo WhatsApp dos cursos');wa.href=courseWhatsApp;wa.target='_blank';wa.rel='noopener noreferrer';wa.addEventListener('click',()=>trackQuiz('quiz_whatsapp_click'));touch.append(wa);
 let email=el('details','quiz-email-details');let sum=el('summary','','Solicitar ficha por e-mail');email.append(sum);
 let form=el('form','quiz-email-form');let label=el('label','','Seu e-mail');label.htmlFor='quiz-lead-email';
 let input=el('input');input.id='quiz-lead-email';input.type='email';input.name='email';input.autocomplete='email';input.placeholder='voce@exemplo.com';input.required=true;input.maxLength=180;
 let consent=el('label','quiz-email-consent'),check=el('input');check.type='checkbox';check.required=true;check.name='consent';consent.append(check,el('span','','Quero receber a ficha de exemplo e informações sobre este curso por e-mail.'));
 let submit=el('button','quiz-email-send','Solicitar ficha e orientações');submit.type='submit';
 let explain=el('p','quiz-contact-note','Na prévia, seu aplicativo de e-mail será aberto para você enviar a solicitação. O cadastro ainda não é salvo automaticamente.');
 let status=el('p','quiz-email-status');status.setAttribute('role','status');status.hidden=true;
 form.append(label,input,consent,submit,explain,status);
 form.addEventListener('submit',e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const mail=encodeURIComponent('Olá! Fiz o quiz da Dgustar Cursos e quero receber a ficha demonstrativa de precificação do cento e informações sobre o curso Salgados de Festa da Loja. Meu e-mail para retorno: '+input.value.trim());
   const href='mailto:dgustravg@gmail.com?subject='+encodeURIComponent('Ficha demonstrativa e curso de salgados')+'&body='+mail;
   trackQuiz('quiz_email_intent');status.hidden=false;status.textContent='Confira e envie a mensagem no seu aplicativo de e-mail. Nenhum cadastro foi salvo nesta página.';
   location.href=href;
 });
 email.append(form);touch.append(email,el('p','quiz-contact-note','Sem cadastro obrigatório. Nenhuma resposta é enviada automaticamente.'));root.append(touch);
 let nav=el('div','quiz-bottom');nav.append(button('Rever última resposta','',()=>{idx=questions.length-1;screen='questions';paint()}),button('Refazer quiz','',()=>resetQuiz(quizMode)));root.append(nav);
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
document.querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{if(applyPromoExpiry())return;returnToQuiz=false;updateTotal();checkout.showModal()}));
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
    prev.disabled=active===0;next.disabled=active===2;count.textContent=(active+1)+' de 3';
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
if(ribbonPause&&ribbonTrack){ribbonPause.addEventListener('click',()=>{let paused=ribbonTrack.classList.toggle('is-paused');ribbonPause.setAttribute('aria-pressed',String(paused));ribbonPause.setAttribute('aria-label',paused?'Retomar destaques':'Pausar destaques');ribbonPause.textContent=paused?'▶':'Ⅱ';});}

/* Encerrar a oferta de virada de ano de fato, sem contador artificial. */
const promoDeadline=new Date('2027-01-01T00:00:00-03:00').getTime();
function applyPromoExpiry(){
 if(Date.now()<promoDeadline)return false;
 if(document.body.classList.contains('promo-ended'))return true;
 document.body.classList.add('promo-ended');
 const banner=document.querySelector('#season-banner');banner.textContent='A oferta de virada de ano foi encerrada.';
 const headline=document.querySelector('#hero-headline');headline.textContent='Aprenda a preparar salgados de festa.';
 document.querySelector('#promo-comparison').hidden=true;
 document.querySelector('#hero-value').hidden=true;
 document.querySelector('.hero-copy .actions .btn').textContent='Ver o curso';
 document.querySelector('#season-offer-label').textContent='DGUSTAR CURSOS';
 document.querySelector('#promo-badge').textContent='OFERTA ENCERRADA';
 document.querySelector('#anchor-price').hidden=true;
 document.querySelector('#price-cap').textContent='Promoção de dezembro encerrada';
 document.querySelector('#promo-price').textContent='Nova oferta em breve';
 document.querySelector('#mobile-price').textContent='Salgados de festa';
 document.querySelector('#mobile-caption').textContent='Nova oferta em breve';
 document.querySelector('.mobile-bar .btn').textContent='Ver curso';
 document.querySelector('#order-comparison').hidden=true;
 document.querySelector('#offer-disclaimer').hidden=true;
 const buy=document.querySelector('#promo-buy');buy.disabled=true;buy.textContent='Inscrições promocionais encerradas';
 document.querySelector('#faq-price').textContent='A oferta de virada de ano encerrou em 31/12/2026. A próxima condição será informada quando estiver disponível.';
 const label=document.querySelector('#countdown-label'), clock=document.querySelector('#countdown-clock');
 if(label)label.textContent='Oferta de virada de ano encerrada';
 if(clock)clock.hidden=true;
 if(checkout.open)checkout.close();
 if(quiz.open&&(screen==='result'||questions[idx]?.id==='oferta'))paint();
 return true;
}
/* Contagem real: a mesma data fixa governa relógio e disponibilidade. */
function remainingParts(deadline, now){
 const seconds=Math.max(0,Math.floor((deadline-now)/1000));
 return [Math.floor(seconds/86400),Math.floor(seconds%86400/3600),Math.floor(seconds%3600/60),seconds%60];
}
function updateCountdown(){
 if(applyPromoExpiry())return false;
 const values=remainingParts(promoDeadline,Date.now());
 ['cd-days','cd-hours','cd-minutes','cd-seconds'].forEach((id,i)=>{
   const e=document.getElementById(id);if(e)e.textContent=String(values[i]).padStart(2,'0');
 });
 return true;
}
if(updateCountdown()){
 const timerId=setInterval(()=>{if(!updateCountdown())clearInterval(timerId)},1000);
 document.addEventListener('visibilitychange',updateCountdown);
}

