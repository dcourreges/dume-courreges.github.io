/* Filter gallery by category */
const btns=document.querySelectorAll('.filters button'),items=document.querySelectorAll('.item');
btns.forEach(b=>b.addEventListener('click',()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));
 items.forEach(i=>i.hidden=!(b.dataset.f==='all'||i.dataset.cat.split(' ').includes(b.dataset.f)))}));
