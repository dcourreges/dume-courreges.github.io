/* Common: dynamic year in footer */
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
