(()=>{
  const section=document.querySelector('#preparo'), video=document.querySelector('#prep-video'), toggle=document.querySelector('#prep-toggle');
  if(!section||!video||!toggle)return;
  const slides=[
    {src:'assets/modelagem.mp4',poster:'assets/modelagem-poster.jpg',title:'Moldagem da coxinha'},
    {src:'assets/recheio.mp4',poster:'assets/recheio-poster.jpg',title:'Preparação do recheio de carne'},
    {src:'assets/assados.mp4',poster:'assets/assados-poster.jpg',title:'Acabamento dos enroladinhos'},
    {src:'assets/embalagem.mp4',poster:'assets/embalagem-poster.jpg',title:'Organização e embalagem dos salgados'},
    {src:'assets/ingredientes.mp4',poster:'assets/ingredientes-poster.jpg',title:'Preparação dos ingredientes'}
  ];
  const buttons=[...section.querySelectorAll('[data-prep-index]')], title=section.querySelector('#prep-title'), count=section.querySelector('#prep-count');
  let index=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches, visible=false, started=false;
  video.muted=true; video.playsInline=true;
  function label(){
    toggle.textContent=paused?'▶ Reproduzir':'Ⅱ Pausar';
    toggle.setAttribute('aria-label',paused?'Reproduzir demonstração':'Pausar demonstração');
    toggle.setAttribute('aria-pressed',String(paused));
  }
  function play(){
    if(paused||!visible||document.hidden)return;
    if(!started){video.src=slides[index].src;started=true;}
    const playing=video.getAttribute('src'), pending=video.play();
    if(pending)pending.catch(e=>{if(e.name!=='AbortError'&&visible&&!document.hidden&&playing===video.getAttribute('src')){paused=true;label()}});
  }
  function select(next){
    index=(next+slides.length)%slides.length;
    video.pause();started=false;video.removeAttribute('src');video.poster=slides[index].poster;video.load();
    video.setAttribute('aria-label',slides[index].title);
    title.textContent=slides[index].title;count.textContent=(index+1)+' / '+slides.length;
    buttons.forEach((b,i)=>{b.classList.toggle('is-selected',i===index);b.setAttribute('aria-pressed',String(i===index))});
    const list=section.querySelector('.prep-list'), active=buttons[index];
    if(list.scrollWidth>list.clientWidth){const r=active.getBoundingClientRect(), l=list.getBoundingClientRect();
      if(r.left<l.left||r.right>l.right)list.scrollTo({left:list.scrollLeft+r.left-l.left-4,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
    play();
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  video.addEventListener('ended',()=>{if(!paused&&visible)select(index+1)});
  toggle.addEventListener('click',()=>{paused=!paused;label();if(paused)video.pause();else play()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else play()});
  const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible)play();else video.pause()},{threshold:0.2});
  observer.observe(video);label();
})();
