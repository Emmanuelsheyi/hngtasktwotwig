// TicketApp client (cleaned)
// Single IIFE to avoid global leakage. This is the cleaned JS file — full features restored.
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

  // Utils
  function showToast(msg, type = 'success', timeout = 3000) {
    if (!toasts) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    toasts.appendChild(t);
    setTimeout(() => t.remove(), timeout);
  }

  function navigate(hash) { location.hash = hash; }

  // Auth helpers
  const SESSION_KEY = 'ticketapp_session';
  function isAuth() { return !!localStorage.getItem(SESSION_KEY); }
  function requireAuth() {
    if (!isAuth()) { showToast('Your session has expired — please log in again.', 'error'); navigate('#/auth/login'); return false; }
    return true;
  }

  // TicketApp clean client
  // Single IIFE to avoid global leakage.
  (function(){
    // Templates
    const tpl = {};
    ['landing','auth-login','auth-signup','dashboard','tickets'].forEach(id => {
      const el = document.getElementById('tpl-' + id);
      tpl[id] = el ? twig.twig({ data: el.innerHTML }) : null;
    });

    const main = document.getElementById('main-content');
    const toasts = document.getElementById('toasts');

    function showToast(msg, type='success', timeout=3000){
      if(!toasts) return;
      const t = document.createElement('div'); t.className = 'toast ' + (type||''); t.textContent = msg; toasts.appendChild(t);
      setTimeout(()=>{ try{ t.remove() }catch(e){} }, timeout);
    }

    const SESSION_KEY='ticketapp_session';
    const TICKETS_KEY='ticketapp_tickets';

    function isAuth(){ return !!localStorage.getItem(SESSION_KEY); }
    function requireAuth(){ if(!isAuth()){ showToast('Your session has expired — please log in again.','error'); location.hash='#/auth/login'; return false } return true }

    function loadTickets(){ try{ return JSON.parse(localStorage.getItem(TICKETS_KEY)) || [] }catch(e){return []} }
    function saveTickets(v){ localStorage.setItem(TICKETS_KEY, JSON.stringify(v)) }

    function renderLanding(){ if(!tpl['landing'] || !main) return; main.innerHTML = tpl['landing'].render(); }
    function renderLogin(){ if(!tpl['auth-login']||!main) return; main.innerHTML = tpl['auth-login'].render(); const form=document.getElementById('login-form'); if(!form) return; form.addEventListener('submit', e=>{ e.preventDefault(); const u=(form.username&&form.username.value||'').trim(); const p=(form.password&&form.password.value||'').trim(); if(!u||!p){ showToast('Username and password required','error'); return } localStorage.setItem(SESSION_KEY, btoa(u+':'+Date.now())); showToast('Login successful'); location.hash='#/dashboard'; }) }
    function renderSignup(){ if(!tpl['auth-signup']||!main) return; main.innerHTML = tpl['auth-signup'].render(); const form=document.getElementById('signup-form'); if(!form) return; form.addEventListener('submit', e=>{ e.preventDefault(); const u=(form.username&&form.username.value||'').trim(); const p=(form.password&&form.password.value||'').trim(); if(!u||p.length<6){ showToast('Invalid input - password min 6 chars','error'); return } localStorage.setItem(SESSION_KEY, btoa(u+':'+Date.now())); showToast('Account created — you are logged in'); location.hash='#/dashboard'; }) }

    function renderDashboard(){ if(!requireAuth()||!tpl['dashboard']||!main) return; const tickets=loadTickets(); const total=tickets.length; const open=tickets.filter(t=>t.status==='open').length; const closed=tickets.filter(t=>t.status==='closed').length; main.innerHTML = tpl['dashboard'].render({ total, open, closed }); const logout=document.getElementById('logout'); if(logout) logout.addEventListener('click', ()=>{ localStorage.removeItem(SESSION_KEY); showToast('Logged out'); location.hash='#/auth/login' }) }

    function renderTickets(){ if(!requireAuth()||!tpl['tickets']||!main) return; const tickets=loadTickets(); main.innerHTML = tpl['tickets'].render({ tickets }); const newBtn=document.getElementById('new-ticket'); if(newBtn) newBtn.addEventListener('click', ()=>openTicketModal()); document.querySelectorAll('[data-action]').forEach(btn=>{ btn.addEventListener('click', ()=>{ const id=btn.getAttribute('data-id'); const action=btn.getAttribute('data-action'); if(action==='delete'){ if(confirm('Delete this ticket?')){ let arr=loadTickets(); arr=arr.filter(t=>t.id!==id); saveTickets(arr); showToast('Ticket deleted'); renderTickets(); } } else if(action==='edit'){ const arr=loadTickets(); const t=arr.find(x=>x.id===id); openTicketModal(t) } }) }) }

    function openTicketModal(ticket){ const modal=document.getElementById('ticket-form-modal'); if(!modal) return; modal.classList.remove('hidden'); const form=document.getElementById('ticket-form'); const title=document.getElementById('modal-title'); if(ticket){ if(title) title.textContent='Edit Ticket'; if(form){ form.title.value=ticket.title; form.description.value=ticket.description; form.status.value=ticket.status; form.id.value=ticket.id } } else { if(title) title.textContent='New Ticket'; if(form){ form.reset(); form.id.value=''} } const cancel=document.getElementById('cancel-ticket'); if(cancel) cancel.onclick=()=>modal.classList.add('hidden'); if(!form) return; form.onsubmit=(e)=>{ e.preventDefault(); const fd=new FormData(form); const data={ title:(fd.get('title')||'').trim(), description:(fd.get('description')||'').trim(), status:fd.get('status') }; if(!data.title||!['open','in_progress','closed'].includes(data.status)){ showToast('Validation error: title and valid status required','error'); return } const id=fd.get('id'); let arr=loadTickets(); if(id){ const idx=arr.findIndex(x=>x.id===id); if(idx>-1){ arr[idx]=Object.assign(arr[idx], data); saveTickets(arr); showToast('Ticket updated'); modal.classList.add('hidden'); renderTickets() } else { showToast('Failed to save ticket','error') } } else { const newTicket=Object.assign({ id:Date.now().toString(), created:Date.now() }, data); arr.push(newTicket); saveTickets(arr); showToast('Ticket created'); modal.classList.add('hidden'); renderTickets() } }

    function router(){ const h=location.hash.replace('#','')||'/'; if(h==='/dashboard'){ renderDashboard() } else if(h==='/tickets'){ renderTickets() } else if(h.startsWith('/auth/login')){ renderLogin() } else if(h.startsWith('/auth/signup')){ renderSignup() } else { renderLanding() } }

    window.addEventListener('hashchange', router);
    window.addEventListener('load', router);

    document.body.addEventListener('click', function(e){ const t=e.target.closest('[data-link]'); if(t){ e.preventDefault(); location.hash=t.getAttribute('data-link') } });

  })();

        function renderTickets(){ if(!requireAuth()||!tpl['tickets']||!main) return; const tickets=loadTickets(); main.innerHTML = tpl['tickets'].render({ tickets }); const newBtn=document.getElementById('new-ticket'); if(newBtn) newBtn.addEventListener('click', ()=>openTicketModal()); document.querySelectorAll('[data-action]').forEach(btn=>{ btn.addEventListener('click', ()=>{ const id=btn.getAttribute('data-id'); const action=btn.getAttribute('data-action'); if(action==='delete'){ if(confirm('Delete this ticket?')){ let arr=loadTickets(); arr=arr.filter(t=>t.id!==id); saveTickets(arr); showToast('Ticket deleted'); renderTickets(); } } else if(action==='edit'){ const arr=loadTickets(); const t=arr.find(x=>x.id===id); openTicketModal(t) } }) }) }

        function openTicketModal(ticket){ const modal=document.getElementById('ticket-form-modal'); if(!modal) return; modal.classList.remove('hidden'); const form=document.getElementById('ticket-form'); const title=document.getElementById('modal-title'); if(ticket){ if(title) title.textContent='Edit Ticket'; if(form){ form.title.value=ticket.title; form.description.value=ticket.description; form.status.value=ticket.status; form.id.value=ticket.id } } else { if(title) title.textContent='New Ticket'; if(form){ form.reset(); form.id.value=''} } const cancel=document.getElementById('cancel-ticket'); if(cancel) cancel.onclick=()=>modal.classList.add('hidden'); if(!form) return; form.onsubmit=(e)=>{ e.preventDefault(); const fd=new FormData(form); const data={ title:(fd.get('title')||'').trim(), description:(fd.get('description')||'').trim(), status:fd.get('status') }; if(!data.title||!['open','in_progress','closed'].includes(data.status)){ showToast('Validation error: title and valid status required','error'); return } const id=fd.get('id'); let arr=loadTickets(); if(id){ const idx=arr.findIndex(x=>x.id===id); if(idx>-1){ arr[idx]=Object.assign(arr[idx], data); saveTickets(arr); showToast('Ticket updated'); modal.classList.add('hidden'); renderTickets() } else { showToast('Failed to save ticket','error') } } else { const newTicket=Object.assign({ id:Date.now().toString(), created:Date.now() }, data); arr.push(newTicket); saveTickets(arr); showToast('Ticket created'); modal.classList.add('hidden'); renderTickets() } }

        function router(){ const h=location.hash.replace('#','')||'/'; if(h==='/dashboard'){ renderDashboard() } else if(h==='/tickets'){ renderTickets() } else if(h.startsWith('/auth/login')){ renderLogin() } else if(h.startsWith('/auth/signup')){ renderSignup() } else { renderLanding() } }

        window.addEventListener('hashchange', router);
        window.addEventListener('load', router);

        document.body.addEventListener('click', function(e){ const t=e.target.closest('[data-link]'); if(t){ e.preventDefault(); location.hash=t.getAttribute('data-link') } });

      })();
      btn.addEventListener('click', () => {
