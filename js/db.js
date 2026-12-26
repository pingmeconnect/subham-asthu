/* Subham Astu — Supabase connection (live).
   The browser never reads tables directly. Every call goes to a sa_* function in the database,
   which checks the session token (or admin role) itself. Requires the supabase-js CDN script
   in index.html, loaded before this file. */
(function () {
  'use strict';

  var SESSION_KEY = 'subham-asthu-session';
  var cfg = window.SA_CONFIG;
  var client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY);

  var biKey = 'sa-bharani-tab-v1';
  function tabToken() {
    try { return sessionStorage.getItem(biKey); } catch (_) { return null; }
  }
  function token() {
    if (tabToken()) return tabToken();
    try { return localStorage.getItem(SESSION_KEY) || ''; } catch (e) { return ''; }
  }

  function setToken(t) {
    try {
      if (tabToken()) {
        sessionStorage.removeItem(biKey);
        if (!t) return;
      }
      if (t) localStorage.setItem(SESSION_KEY, t);
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* session kept for this page only */ }
  }

  // Calls a sa_* function with named parameters. Resolves with the JSON result.
  function rpc(name, args) {
    return client.rpc(name, args || {}).then(function (res) {
      if (res.error) throw new Error(res.error.message);
      return res.data;
    });
  }

  function watch(check){
 let busy=false
 const poll=async()=>{
  if(busy||document.hidden)return
  busy=true
  try{await check()}catch{}finally{busy=false}
 }
 addEventListener('pageshow',poll)
 addEventListener('online',poll)
 addEventListener('focus',poll)
 document.addEventListener('visibilitychange',poll)
 setInterval(poll,5000)
 poll()
}
  if(tabToken())watch(async()=>{
    const t=tabToken()
    if(!t)return
    const r=await client.rpc('sa_me',{p_token:t}).abortSignal(AbortSignal.timeout(8000))
    if(!r.error&&r.data===null&&tabToken()===t){
      sessionStorage.removeItem(biKey)
      document.documentElement.replaceChildren()
      location.replace('/?locked=1')
    }
  })
  window.SADB = { rpc: rpc, token: token, setToken: setToken };
})();
