/* Motion is progressive enhancement. Content remains visible even without JS. */
(() => {
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const targets=document.querySelectorAll('main .dg-real-head,main .voices-head,main #aulas .section-head,main .prep-heading,main .selling-intro,main .pricing-intro,main .path-content,main .quiz-call,main .authority,main .offer-inner,main .faq h2');
 const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('site-enter');io.unobserve(e.target);}});},{threshold:.13});
 targets.forEach(t=>io.observe(t));
})();
