(function(){
var P=[["index.html", "Accueil"], ["bilan-urodynamique.html", "Bilan urodynamique"], ["services.html", "Services"], ["medecins.html", "Nos médecins"], ["conseils.html", "Conseils & FAQ"], ["contact.html", "Contact"]],IC={"mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>", "phone": "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z\"/>", "pin": "<path d=\"M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>"};
function svg(k){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'}
var cur=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
function on(h){return h.replace('.html','')===cur?' class="on"':''}
var nav=P.slice(0,5).map(function(p){return '<a href="'+p[0]+'"'+on(p[0])+'>'+p[1]+'</a>'}).join('')+'<a href="contact.html" class="navc'+(cur==='contact'?' on':'')+'">Contact</a>';
document.getElementById('hd').innerHTML=
'<div class="top"><div class="wrap"><span class="tag1">Urologie et rééducation pelvienne à Douira.</span><div class="r"><a class="em" href="mailto:clinicpelvichealth@gmail.com">'+svg('mail')+'clinicpelvichealth@gmail.com</a><a href="tel:+213672139877">'+svg('phone')+'0672 13 98 77</a></div></div></div>'+
'<header><div class="wrap"><a class="brand" href="index.html" aria-label="Pelvic Health Clinic, accueil"><img src="assets/logo-mark.png" alt=""><span><b>Pelvic Health Clinic</b><small>Urologie · Rééducation</small></span></a>'+
'<nav id="nav" aria-label="Navigation principale">'+nav+'</nav>'+
'<a class="tel" href="tel:+213672139877"><span class="ci">'+svg('phone')+'</span><span><b>0672 13 98 77</b><small>Appelez-nous</small></span></a>'+
'<a class="btn sm" href="contact.html">Prendre rendez-vous</a><button id="burger" aria-label="Menu" aria-expanded="false">Menu</button></div></header>';
document.getElementById('ft').innerHTML=
'<footer><div class="wrap"><div class="fgrid"><div><span class="logo-tile"><img src="assets/logo-mark.png" alt="Pelvic Health Clinic"></span><p>Diagnostic précis, prise en charge globale, meilleure qualité de vie.</p></div>'+
'<div><h4>Pages</h4>'+P.map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a>'}).join('')+'</div>'+
'<div><h4>Nos soins</h4><a href="bilan-urodynamique.html">Bilan urodynamique</a><a href="services.html">Urologie</a><a href="services.html">Rééducation périnéale</a><a href="services.html">Rééducation fonctionnelle</a></div>'+
'<div><h4>Contact</h4><div class="fi">'+svg('pin')+'<span>Douira, en face de l’hôpital</span></div><div class="fi">'+svg('phone')+'<span><a href="tel:+213672139877">0672 13 98 77</a></span></div><div class="fi">'+svg('mail')+'<span><a href="mailto:clinicpelvichealth@gmail.com">clinicpelvichealth@gmail.com</a></span></div></div></div>'+
'<div class="copy">© 2026 Pelvic Health Clinic. Tous droits réservés.</div></div></footer>';
var b=document.getElementById('burger'),n=document.getElementById('nav');
b.onclick=function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var f=document.getElementById('f');
if(f)f.onsubmit=function(e){e.preventDefault();var d=new FormData(f);location.href='mailto:clinicpelvichealth@gmail.com?subject='+encodeURIComponent('Demande de rendez-vous')+'&body='+encodeURIComponent('Nom: '+d.get('n')+'\nTéléphone: '+d.get('t')+'\nMotif: '+d.get('s')+'\n\n'+d.get('m'))};
})();
