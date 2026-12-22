'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const FONE='5551986107039',NSEI='Ainda não sei';
const limpa=v=>String(v||'').trim().replace(/\s+/g,' ');
$('#year').textContent=new Date().getFullYear();

/* ---- pedido: um só estado para a abertura, os cartões e o formulário final ---- */
const P={lugar:'',serv:new Set(),cidade:'',nome:'',msg:''};
const texto=()=>{const l=['Oi! Vim pelo site. Quero pedir um orçamento.'];
  if(limpa(P.nome))l.push('Nome: '+limpa(P.nome));if(P.lugar)l.push('Lugar: '+P.lugar);if(limpa(P.cidade))l.push('Bairro e cidade: '+limpa(P.cidade));
  if(P.serv.size)l.push('Serviço: '+[...P.serv].join(', '));if(limpa(P.msg))l.push('Mensagem: '+limpa(P.msg));return l.join('\n')};
const abrir=()=>{const a=document.createElement('a');a.href='https://wa.me/'+FONE+'?text='+encodeURIComponent(texto());a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
const reais=()=>[...P.serv].filter(s=>s!==NSEI);
function pinta(){
  $$('[data-lugar]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lugar===P.lugar));
  $$('[data-serv]').forEach(b=>b.setAttribute('aria-pressed',P.serv.has(b.dataset.serv)));
  $$('[data-card]').forEach(c=>c.classList.toggle('sel',P.serv.has(c.dataset.card)));
  $$('[data-campo]').forEach(i=>{if(i!==document.activeElement&&i.value!==P[i.dataset.campo])i.value=P[i.dataset.campo]});
  $('#prev').textContent=texto();const n=reais().length;
  $('#barT').textContent=n?(n===1?'1 serviço no pedido: ':n+' serviços no pedido: ')+reais().join(', '):'';
  $('#barB').textContent=n?'Finalizar pedido':'Pedir orçamento';$('#barra').classList.toggle('cheia',n>0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lugar],[data-serv]');if(!b)return;
  if(b.dataset.lugar)P.lugar=b.dataset.lugar;
  else{const s=b.dataset.serv;if(P.serv.has(s))P.serv.delete(s);else{if(s===NSEI)P.serv.clear();else P.serv.delete(NSEI);P.serv.add(s)}}
  $$('.erro').forEach(x=>x.hidden=true);pinta();if(b.classList.contains('op'))passo(2)});
$$('[data-campo]').forEach(i=>i.addEventListener('input',()=>{P[i.dataset.campo]=i.value;i.removeAttribute('aria-invalid');$$('.erro').forEach(x=>x.hidden=true);pinta()}));

/* ---- abertura em 3 passos ---- */
const qf=$('#quickForm');let atual=1;
function passo(n,foco=true){atual=n;qf.dataset.n=n;$$('fieldset',qf).forEach(f=>f.hidden=+f.dataset.p!==n);$('#pasN').textContent='Passo '+n+' de 3';
  if(foco)(n===3?$('fieldset[data-p="3"] input',qf):$('fieldset[data-p="'+n+'"] button',qf)).focus({preventScroll:true})}
passo(1,false);$$('.volta',qf).forEach(b=>b.addEventListener('click',()=>passo(atual-1)));
$('#p2').addEventListener('click',()=>{if(!P.serv.size){$('[data-p="2"] .erro',qf).hidden=false;return}passo(3)});
qf.addEventListener('submit',e=>{e.preventDefault();if(atual===2)return $('#p2').click();if(atual!==3)return;const i=$('[data-campo]',qf);
  if(!limpa(P.cidade)){i.setAttribute('aria-invalid','true');$('[data-p="3"] .erro',qf).hidden=false;i.focus();return}abrir()});

/* ---- formulário final ---- */
const lf=$('#leadForm');lf.addEventListener('submit',e=>{e.preventDefault();const er=$('#erroF'),falta=[];
  $$('[required]',lf).forEach(i=>{const v=!limpa(i.value);i.toggleAttribute('aria-invalid',v);if(v){i.setAttribute('aria-invalid','true');falta.push(i)}});
  if(falta.length){er.textContent=falta.length>1?'Preencha seu nome e a cidade.':falta[0].name==='nome'?'Preencha seu nome.':'Preencha o bairro e a cidade.';er.hidden=false;falta[0].focus();return}
  if(!P.serv.size){er.textContent='Marque pelo menos um serviço. Se tiver dúvida, marque "Ainda não sei".';er.hidden=false;return}abrir()});

/* ---- menu, seção atual e barra ---- */
const mb=$('#menuBtn'),topo=$('.topo');const menu=v=>{mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');topo.classList.toggle('aberto',v)};
mb.addEventListener('click',()=>menu(mb.getAttribute('aria-expanded')!=='true'));$$('#nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&topo.classList.contains('aberto')){menu(false);mb.focus()}});
const links=$$('#nav a'),ver=new Map();new Set(links.map(a=>a.hash)).forEach(h=>new IntersectionObserver(([x])=>{ver.set(h,x.isIntersecting);links.forEach(a=>ver.get(a.hash)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))},{rootMargin:'-45% 0px -54% 0px'}).observe($(h)));
const barra=$('#barra'),esc=new Map();[$('.hero'),$('#contato'),$('.pe')].forEach(s=>new IntersectionObserver(([x])=>{esc.set(s,x.isIntersecting);barra.hidden=[...esc.values()].some(Boolean)}).observe(s));

/* ---- avaliações no celular ---- */
$$('[data-mais]').forEach(b=>b.addEventListener('click',()=>{const l=document.getElementById(b.dataset.mais),n=$('.mais',l);l.classList.add('todas');b.setAttribute('aria-expanded','true');b.hidden=true;const f=$('button',n)||n;if(f===n)n.tabIndex=-1;f.focus({preventScroll:true})}));

/* ---- foto ampliada ---- */
const lb=$('#lb');let lista=[],pos=0,origem=null;
const mostra=n=>{pos=(n+lista.length)%lista.length;const x=lista[pos];$('#lbI').src=x.src;$('#lbI').alt=x.alt;$('#lbC').textContent=x.cap+(lista.length>1?' ('+(pos+1)+' de '+lista.length+')':'');lb.classList.toggle('so',lista.length<2)};
const amplia=(l,n,de)=>{lista=l;origem=de;mostra(n);lb.showModal();document.documentElement.classList.add('trava')};
$$('.z[data-g]').forEach(b=>b.addEventListener('click',()=>{const g=$$('.z[data-g="'+b.dataset.g+'"]');amplia(g.map(x=>({src:$('img',x).getAttribute('src'),alt:$('img',x).alt,cap:x.dataset.cap})),g.indexOf(b),b)}));
$('#lbA').addEventListener('click',()=>mostra(pos-1));$('#lbP').addEventListener('click',()=>mostra(pos+1));$('#lbX').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});lb.addEventListener('close',()=>{document.documentElement.classList.remove('trava');origem?.focus({preventScroll:true})});
lb.addEventListener('keydown',e=>{if(lista.length>1&&e.key==='ArrowLeft')mostra(pos-1);if(lista.length>1&&e.key==='ArrowRight')mostra(pos+1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(lista.length>1&&Math.abs(d)>50)mostra(pos+(d<0?1:-1))});

/* ---- certificados ---- */
const cb=$$('[data-cert]'),cl=cb.map(b=>({src:b.dataset.cert,alt:'Certificado: '+b.dataset.cap,cap:b.dataset.cap}));let ci=Math.max(0,cb.findIndex(b=>b.hasAttribute('aria-current')));
cb.forEach((b,n)=>b.addEventListener('click',()=>{ci=n;cb.forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');const i=$('#certV img');i.src=cl[n].src;i.alt=cl[n].alt;if(!$('#certV').offsetParent)amplia(cl,n,b)}));
$('#certV').addEventListener('click',e=>amplia(cl,ci,e.currentTarget));

/* ---- mapa e busca de cidade ---- */
const REG={poa:'Porto Alegre',metro:'Região Metropolitana',serra:'Serra Gaúcha',lit:'Litoral',sc:'Santa Catarina'};
const chave=s=>limpa(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s*[,/(-]\s*(rs|sc)\)?$/,'').replace(/['’-]/g,' ');
const mapa=$('#mapa');let cids=null,pino=null;
const realce=r=>{$$('[data-reg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.reg===r));mapa.dataset.on=r||'';$$('path[data-r]',mapa).forEach(p=>p.classList.toggle('sim',p.dataset.r===r))};
const carrega=async()=>{if(cids)return;try{const[s,c]=await Promise.all([fetch('assets/mapa.svg').then(r=>r.text()),fetch('assets/cidades.json').then(r=>r.json())]);if(cids)return;cids=c;
  const v=document.importNode(new DOMParser().parseFromString(s,'image/svg+xml').documentElement,true),i=$('img',mapa);v.setAttribute('role','img');v.setAttribute('aria-label',i.alt);
  pino=document.createElementNS('http://www.w3.org/2000/svg','g');pino.setAttribute('class','pino');pino.setAttribute('visibility','hidden');
  for(const[r,c]of[[17,'halo'],[7,'ponto']]){const o=document.createElementNS('http://www.w3.org/2000/svg','circle');o.setAttribute('r',r);o.setAttribute('class',c);pino.append(o)}
  v.append(pino);i.replaceWith(v);$('#cidL').append(...c.map(x=>{const o=document.createElement('option');o.value=x[0]+', '+x[1];return o}));
  $$('path[data-r]',v).forEach(p=>{if(REG[p.dataset.r]){p.addEventListener('click',()=>marca(p.dataset.r))}})}catch(e){/* fica a imagem do mapa */}};
const marca=r=>{const ja=mapa.dataset.on===r;pino?.setAttribute('visibility','hidden');$('#resp').replaceChildren();realce(ja?'':r)};
$$('[data-reg]').forEach(b=>b.addEventListener('click',async()=>{await carrega();marca(b.dataset.reg)}));
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();carrega()}},{rootMargin:'600px'}).observe(mapa);
const resposta=(tit,txt,botao,fn)=>{const b=document.createElement('strong'),p=document.createElement('p'),a=document.createElement('a');b.textContent=tit;p.textContent=txt;a.className='bl';a.href='#contato';a.textContent=botao;a.addEventListener('click',fn);$('#resp').replaceChildren(b,p,a)};
$('#cidForm').addEventListener('submit',async e=>{e.preventDefault();const q=limpa($('#cid').value);if(!q){$('#cid').focus();return}await carrega();
  const uf=/\bsc\)?$/i.test(q)?'SC':/\brs\)?$/i.test(q)?'RS':'',k=chave(q),l=(cids||[]).filter(c=>chave(c[0])===k&&(!uf||c[1]===uf)),c=l.find(x=>x[2]!=='rs')||l[0];
  const usa=n=>()=>{P.cidade=n;pinta()};
  if(!c){pino?.setAttribute('visibility','hidden');realce('');resposta('Não achei "'+q+'" na lista.','Confira se o nome está completo ou mande o endereço, que a gente confirma.','Mandar meu endereço',usa(q));return}
  const n=c[0]+', '+c[1];realce(c[2]==='rs'?'':c[2]);if(pino){pino.setAttribute('transform','translate('+c[3]+' '+c[4]+')');pino.setAttribute('visibility','visible')}
  if(c[2]==='rs')resposta(n+' fica fora das regiões de costume.','Mande o pedido mesmo assim, que a gente confirma se consegue atender.','Consultar para '+c[0],usa(n));
  else resposta('Sim, a gente atende '+c[0]+'.',c[2]==='poa'?'É a nossa cidade principal.':'Fica '+({metro:'na Região Metropolitana',serra:'na Serra Gaúcha',lit:'no Litoral',sc:'em Santa Catarina'})[c[2]]+'.','Pedir orçamento em '+c[0],usa(n))});
pinta();
