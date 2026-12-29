/* Compact, finite rotating list of reasons; no prize, random reward or forced selection. */
(() => {
 const reasons=[
  'Make party food at home',
  'Learn a new kitchen skill',
  'Plan my first party tray',
  'Explore a side business',
  'Grow my food business',
  'Know what to charge',
  'Cook for family and friends',
  'Discover Brazilian food'
 ];
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function mount(host,{context='site'}={}){
  if(!host||host.dataset.mounted)return;
  host.dataset.mounted='true';
  host.innerHTML='<div class="goal-roulette" role="group" aria-label="Reasons to learn"><span class="goal-caption">MY GOAL</span><div class="goal-window" role="status" aria-live="off"><span class="goal-word">Make party food at home</span></div><button type="button" class="goal-next" aria-label="See another goal" title="See another goal"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><path d="M4 7h13m-4-4 4 4-4 4M20 17H7m4-4-4 4 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
  const box=host.firstElementChild,view=box.querySelector('.goal-window'),word=view.firstElementChild,next=box.querySelector('.goal-next');
  let index=0,timer,frame,observer,started=false,stopped=false;
  function swap(i,manual=false){
   index=i%reasons.length;word.textContent=reasons[index];
   word.classList.remove('goal-arriving');
   if(!motion.matches){void word.offsetWidth;word.classList.add('goal-arriving');}
   if(manual)view.setAttribute('aria-live','polite');
  }
  function stop(){stopped=true;clearTimeout(timer);cancelAnimationFrame(frame);observer?.disconnect();}
  function start(){
   if(started||stopped||motion.matches||document.hidden||!host.isConnected)return;
   started=true;observer?.disconnect();
   const pace=[150,160,180,205,255,320,410,510];
   let step=0;
   function turn(){
    if(stopped||!host.isConnected||document.hidden||motion.matches){stop();return;}
    swap(step+1);
    step++;
    if(step<pace.length)timer=setTimeout(turn,pace[step]);
    else stop();
   }
   timer=setTimeout(turn,450);
  }
  next.addEventListener('click',()=>{stop();swap(index+1,true);});
  box.addEventListener('focusin',stop);
  if('IntersectionObserver' in window){
   observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))start();},{threshold:.6});
   observer.observe(host);
  }else frame=requestAnimationFrame(start);
 }
 window.DgustarGoals={mount};
 mount(document.querySelector('#hero-goal'));
})();
