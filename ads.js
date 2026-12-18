/* Google Ads — conversão "Clique no WhatsApp", com aviso de cookies (LGPD).
   Desligado enquanto AW estiver vazio: o site não usa cookies. Para ligar, preencha AW e LABEL. */
(function(){
  var AW='', LABEL='';
  if(!AW||!LABEL)return;
  var KEY='mpt-cookies', escolha=null;
  try{escolha=localStorage.getItem(KEY)}catch(e){}
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  var ligado=false;
  function ligar(){
    if(ligado)return; ligado=true;
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    gtag('js',new Date()); gtag('config',AW);
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+AW; document.head.appendChild(s);
  }
  var ultimo=0;
  function conv(){ if(!ligado)return; var t=Date.now(); if(t-ultimo<1500)return; ultimo=t;
    gtag('event','conversion',{send_to:AW+'/'+LABEL,transport_type:'beacon'}); }
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"]'):null; if(a)conv();},true);
  var f=document.getElementById('leadForm'); if(f)f.addEventListener('submit',function(){if(f.checkValidity())conv();});
  if(escolha==='sim'){ligar();return}
  if(escolha==='nao')return;
  var b=document.createElement('div'); b.className='cookie-bar'; b.setAttribute('role','region'); b.setAttribute('aria-label','Aviso de cookies');
  var p=document.createElement('p'); p.textContent='Usamos um cookie do Google Ads só para saber quantas pessoas chamam no WhatsApp pelo anúncio. Você pode recusar.';
  var ok=document.createElement('button'); ok.type='button'; ok.textContent='Aceitar';
  var no=document.createElement('button'); no.type='button'; no.textContent='Recusar';
  function fim(v){try{localStorage.setItem(KEY,v)}catch(e){} b.remove(); if(v==='sim')ligar();}
  ok.onclick=function(){fim('sim')}; no.onclick=function(){fim('nao')};
  var d=document.createElement('div'); d.append(no,ok); b.append(p,d); document.body.appendChild(b);
})();
