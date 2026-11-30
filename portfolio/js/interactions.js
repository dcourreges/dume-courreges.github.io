/* Elements with data-depth drift slightly with the mouse (desktop only) */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&matchMedia('(hover:hover)').matches){
 const els=document.querySelectorAll('[data-depth]');
 addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  els.forEach(el=>el.style.transform=`translate(${x*el.dataset.depth}px,${y*el.dataset.depth}px)`)})}
