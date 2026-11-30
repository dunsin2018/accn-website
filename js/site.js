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
