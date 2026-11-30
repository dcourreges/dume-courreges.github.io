/* Mobile menu + short fade-out between pages */
const burger=document.querySelector('.burger'),menu=document.getElementById('nav');
burger?.addEventListener('click',()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open')));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',e=>{const a=e.target.closest('a');
 if(calm||!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.origin!==location.origin||a.pathname===location.pathname||a.protocol==='mailto:')return;
 e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,170)});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
