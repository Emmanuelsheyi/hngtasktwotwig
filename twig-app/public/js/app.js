 (function(){
  // Simple hash router + Twig.js rendering
  const tpl = {};
  ['landing','auth-login','auth-signup','dashboard','tickets'].forEach(id => {
    const el = document.getElementById('tpl-' + id);
    tpl[id] = el ? twig.twig({ data: el.innerHTML }) : null;
  });

  const main = document.getElementById('main-content');
  const toasts = document.getElementById('toasts');
  if (document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();
(
function(){
  // Simple hash router + Twig.js rendering
  const tpl = {};
  ['landing','auth-login','auth-signup','dashboard','tickets'].forEach(id=>{
    const el=document.getElementById('tpl-'+id);
    tpl[id]=el?twig.twig({data:el.innerHTML}):null;
  });

  const main=document.getElementById('main-content');
  const toasts=document.getElementById('toasts');
  document.getElementById('year').textContent=new Date().getFullYear();

  // Minimal clean app to remove parse errors. Full app logic can be restored later.
  (function(){
    // Minimal stub
    console.log('TicketApp (minimal) loaded');
    window.addEventListener('load', function(){
      // no-op for now
    });
  })();
      const form = document.getElementById('login-form');
