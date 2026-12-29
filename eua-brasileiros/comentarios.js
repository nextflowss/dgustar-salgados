(() => {
 const track=document.getElementById('voices-track'),section=document.getElementById('comentarios'),pause=document.getElementById('voices-pause');
 if(!track||!section||!pause)return;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let manualPause=reduce.matches,visible=false,hover=false,focused=false,direction=1,timer;
 function step(dir,manual=false){
  const max=Math.max(0,track.scrollWidth-track.clientWidth);
  if(!manual){if(track.scrollLeft>=max-6)direction=-1;else if(track.scrollLeft<=6)direction=1;dir=direction;}
  const card=track.querySelector('.voice-card');if(!card)return;
  const amount=card.getBoundingClientRect().width+12;
  track.scrollTo({left:Math.max(0,Math.min(max,track.scrollLeft+dir*amount)),behavior:reduce.matches?'instant':'smooth'});
 }
 function schedule(){clearInterval(timer);if(visible&&!manualPause&&!hover&&!focused&&!document.hidden&&!reduce.matches)timer=setInterval(()=>step(direction),4200);}
 function update(){pause.textContent=manualPause?'▶':'Ⅱ';pause.setAttribute('aria-pressed',String(manualPause));pause.setAttribute('aria-label',manualPause?'Ativar movimento dos comentários':'Pausar movimento dos comentários');schedule();}
 document.getElementById('voices-prev').addEventListener('click',()=>{step(-1,true);schedule();});
 document.getElementById('voices-next').addEventListener('click',()=>{step(1,true);schedule();});
 pause.addEventListener('click',()=>{manualPause=!manualPause;update();});
 section.addEventListener('pointerenter',()=>{hover=true;schedule();});
 section.addEventListener('pointerleave',()=>{hover=false;schedule();});
 section.addEventListener('focusin',()=>{focused=true;schedule();});
 section.addEventListener('focusout',e=>{focused=section.contains(e.relatedTarget);schedule();});
 track.addEventListener('touchstart',()=>{clearInterval(timer);},{passive:true});track.addEventListener('touchend',schedule,{passive:true});
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:.35}).observe(section);else visible=true;
 update();
})();
