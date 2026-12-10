function initAccn(){
  const nav=document.querySelector('.primary-nav'); const toggle=document.querySelector('.menu-button');
  toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}});
  document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target)){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
  const filters=[...document.querySelectorAll('.filter-chip')];const cards=[...document.querySelectorAll('.program-tile')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{const active=b===btn;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});cards.forEach(c=>c.hidden=btn.dataset.filter!=='All' && c.dataset.group!==btn.dataset.filter)}));
  document.querySelectorAll('[data-year]').forEach(e=>e.textContent=String(new Date().getFullYear()));
  const topic=document.querySelector('#topicSelect');if(topic){const query=new URLSearchParams(location.search).get('topic');if(query){const found=[...topic.options].find(o=>o.value.toLowerCase()===query.toLowerCase());if(found)topic.value=found.value; else if(query.toLowerCase().includes('community'))topic.value='Community support'; else if(query.toLowerCase().includes('culture'))topic.value='Culture and events'}}
  const form=document.querySelector('#accnForm');
  if(form){form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('.form-submit');const original=btn?btn.innerHTML:'';if(btn){btn.disabled=true;btn.textContent='Sending…'}
    form.querySelector('.form-error')?.remove();
    try{const res=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
      if(res.ok){const next=form.querySelector('input[name="_next"]')?.value||'thank-you.html';window.location.href=next;return}
      throw new Error('submit failed');
    }catch(err){if(btn){btn.disabled=false;btn.innerHTML=original}
      const note=document.createElement('p');note.className='form-small form-error';note.setAttribute('role','alert');note.textContent='Sorry — your inquiry could not be sent just now. Please try again in a moment.';
      form.appendChild(note);}})}
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAccn, {once:true}); else initAccn();

/* Round 2: scroll-in reveal + count-up targets.
   Progressive enhancement only; respects reduced motion. */
(function(){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll(
    '.accn-mission-content,.quick-link,.work-intro,.accn-program,.targets-head,.target-stat,.spotlight-copy,.accn-values-grid article,.leader-layout>div,.leader-list,.accn-action-inner,.program-tile,.involvement-grid article,.two-cards article,.principles article,.founder-list article,.form-card,.info-panel'
  );
  if(!reduced && 'IntersectionObserver' in window){
    targets.forEach((el,i)=>{
      el.classList.add('reveal');
      const sibs = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      if(sibs>0 && sibs<5) el.classList.add('reveal-d'+sibs);
    });
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    targets.forEach(el=>io.observe(el));
  }
  const counters = document.querySelectorAll('[data-count]');
  if(counters.length && !reduced && 'IntersectionObserver' in window){
    const cio = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        cio.unobserve(e.target);
        const end = parseInt(e.target.dataset.count,10);
        const dur = 1400, t0 = performance.now();
        const tick = now=>{
          const p = Math.min((now-t0)/dur,1);
          const eased = 1-Math.pow(1-p,3);
          e.target.textContent = String(Math.round(end*eased));
          if(p<1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },{threshold:.4});
    counters.forEach(c=>{ c.textContent='0'; cio.observe(c); });
  }
})();

/* Motion layer: header compaction + gentle photo parallax */
(function(){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;
  const photos = reduced ? [] : [...document.querySelectorAll('.spotlight-photo img,.essay-photo img,.wide-image img')];
  function update(){
    ticking = false;
    document.body.classList.toggle('scrolled', window.scrollY > 40);
    const vh = window.innerHeight;
    photos.forEach(img=>{
      const r = img.parentElement.getBoundingClientRect();
      if(r.bottom < 0 || r.top > vh) return;
      const progress = (r.top + r.height/2 - vh/2) / vh; /* -0.5..0.5ish */
      img.style.transform = 'scale(1.14) translateY(' + (progress * -26).toFixed(1) + 'px)';
    });
  }
  function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll, {passive:true});
  update();
})();
