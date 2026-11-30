/* Language switch: FR (default), EN, CO. Choice is remembered in localStorage. */
let lang='fr';
try{const s=localStorage.getItem('lang');if(I18N[s])lang=s}catch(e){}
function setLang(l){lang=l;const d=I18N[l];document.documentElement.lang=l;
 document.querySelectorAll('[data-i18n]').forEach(e=>{if(d[e.dataset.i18n])e.textContent=d[e.dataset.i18n]});
 const k=document.body.dataset.title;if(k)document.title=d[k]+' — '+document.body.dataset.name.replace('Dominique',d.fn);
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 try{localStorage.setItem('lang',l)}catch(e){}}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
setLang(lang);
