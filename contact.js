var f=document.getElementById('f'),ar=document.documentElement.lang=='ar';
function cc(){var s=window.CLINIC||{};return{email:s.email||'clinicpelvichealth@gmail.com',wa:s.wa||'213672139877'}}
function txt(){return (ar?'طلب موعد : ':'Demande de rendez-vous : ')+f.s.value+'\n\n'+(f.m.value?f.m.value+'\n\n':'')+f.n.value+(ar?'\nالهاتف : ':'\nTéléphone : ')+f.t.value}
f.onsubmit=function(e){e.preventDefault();location.href='mailto:'+cc().email+'?subject='+encodeURIComponent((ar?'طلب موعد : ':'Rendez-vous : ')+f.s.value)+'&body='+encodeURIComponent(txt())};
document.getElementById('wa').onclick=function(){if(!f.reportValidity())return;window.open('https://wa.me/'+cc().wa+'?text='+encodeURIComponent(txt()),'_blank','noopener')};
