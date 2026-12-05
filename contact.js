var f=document.getElementById('f');
function txt(){return 'Demande de rendez-vous : '+f.s.value+'\n\n'+(f.m.value?f.m.value+'\n\n':'')+f.n.value+'\nTéléphone : '+f.t.value}
f.onsubmit=function(e){e.preventDefault();location.href='mailto:clinicpelvichealth@gmail.com?subject='+encodeURIComponent('Rendez-vous : '+f.s.value)+'&body='+encodeURIComponent(txt())};
document.getElementById('wa').onclick=function(){if(!f.reportValidity())return;window.open('https://wa.me/213672139877?text='+encodeURIComponent(txt()),'_blank','noopener')};
