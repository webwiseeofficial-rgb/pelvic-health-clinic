/* Pelvic Health Clinic : coordonnées éditables + statistiques de visites (Supabase, sans bibliothèque) */
(function(){
var C=window.PC_CONFIG||{};
if(!C.url||!C.key||C.url.indexOf('VOTRE')>-1)return; /* non configuré : le site garde ses valeurs écrites dans le HTML */
var H={apikey:C.key,Authorization:'Bearer '+C.key};
var ar=document.documentElement.lang==='ar';
function q(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}

/* ---------- Coordonnées ---------- */
function intl(p){var d=String(p||'').replace(/[^\d+]/g,'');if(!d)return'';if(d[0]==='+')return d;if(d.slice(0,2)==='00')return'+'+d.slice(2);if(d[0]==='0')return'+213'+d.slice(1);return'+'+d}
function apply(s){
  if(!s)return;
  s.tel=intl(s.phone);s.wa=intl(s.whatsapp||s.phone).replace('+','');
  window.CLINIC=s;
  if(s.phone){q('[data-c=phone]').forEach(function(e){e.textContent=s.phone});q('[data-c=tel]').forEach(function(e){e.href='tel:'+s.tel})}
  if(s.email){q('[data-c=email]').forEach(function(e){e.textContent=s.email});q('[data-c=mailto]').forEach(function(e){e.href='mailto:'+s.email})}
  var a=ar?s.address_ar:s.address_fr;
  if(a)q('[data-c=address]').forEach(function(e){e.textContent=a});
}
try{apply(JSON.parse(ls('pc_settings')))}catch(e){}
fetch(C.url+'/rest/v1/site_settings?id=eq.1&select=phone,whatsapp,email,address_fr,address_ar',{headers:H,cache:'no-store'})
 .then(function(r){return r.ok?r.json():[]})
 .then(function(rows){if(rows&&rows[0]){ls('pc_settings',JSON.stringify(rows[0]));apply(rows[0])}})
 .catch(function(){});

/* ---------- Statistiques ---------- */
if(/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent)||navigator.webdriver||ls('pc_notrack')==='1'||location.pathname.indexOf('/admin')===0)return;
function rid(){return Math.random().toString(36).slice(2,12)+Date.now().toString(36)}
var vid=ls('pc_vid');if(!vid){vid=rid();ls('pc_vid',vid)}
var sid=ss('pc_sid');if(!sid){sid=rid();ss('pc_sid',sid)}
var path=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'').replace(/(.)\/$/,'$1')||'/';
var ref='';try{if(document.referrer){var u=new URL(document.referrer);if(u.host!==location.host)ref=u.host.replace(/^www\./,'')}}catch(e){}
var utm=(new URLSearchParams(location.search).get('utm_source')||'').slice(0,60);
var w=window.innerWidth,dev=w<768?'mobile':(w<1100?'tablet':'desktop');
function send(ev){
  fetch(C.url+'/rest/v1/visits',{method:'POST',keepalive:true,headers:Object.assign({'Content-Type':'application/json',Prefer:'return=minimal'},H),
    body:JSON.stringify({event:ev,path:path.slice(0,200),lang:ar?'ar':'fr',visitor_id:vid,session_id:sid,referrer:ref||null,utm_source:utm||null,device:dev,screen_w:w})}).catch(function(){});
}
send('view');
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a'),h=a?(a.getAttribute('href')||''):'';
  if(h.indexOf('tel:')===0)send('call');
  else if(h.indexOf('wa.me')>-1)send('whatsapp');
  else if(h.indexOf('mailto:')===0)send('email');
  var b=e.target.closest&&e.target.closest('#wa'),fm=document.getElementById('f');
  if(b&&fm&&fm.checkValidity())send('whatsapp');
});
var fm=document.getElementById('f');if(fm)fm.addEventListener('submit',function(){send('email')});
})();
