'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const phone='5551986107039';
const wa=(message)=>'https://wa.me/'+phone+'?text='+encodeURIComponent('Oi! Vim pelo site. '+message);
const year=$('#year'); if(year) year.textContent=new Date().getFullYear();
const menu=$('#menuBtn'); if(menu) menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));$('.site-header')?.classList.toggle('nav-open',open)});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>{menu?.setAttribute('aria-expanded','false');$('.site-header')?.classList.remove('nav-open')}));
const form=$('#leadForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form),clean=v=>String(v||'').trim().replace(/[\r\n]+/g,' '),parts=['Nome: '+clean(f.get('nome')),'Bairro e cidade: '+clean(f.get('localidade')),'Tipo de lugar: '+clean(f.get('tipo')),'Serviço: '+clean(f.get('servico'))];if(clean(f.get('mensagem')))parts.push('Mensagem: '+clean(f.get('mensagem')));window.open(wa('Quero pedir um orçamento.\n'+parts.join('\n')),'_blank','noopener')});

$$('[data-go]').forEach(b=>b.addEventListener('click',()=>{const t=document.getElementById(b.dataset.t),c=t.firstElementChild,g=parseFloat(getComputedStyle(t).columnGap)||0;t.scrollBy({left:Number(b.dataset.go)*(c.getBoundingClientRect().width+g),behavior:'smooth'})}));
const bar=$('.mobile-cta'),hero=$('.hero');if(bar&&hero&&'IntersectionObserver'in window)new IntersectionObserver(e=>bar.classList.toggle('on',!e[0].isIntersecting)).observe(hero);else bar?.classList.add('on');

const qf=$('#quickForm');if(qf)qf.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(qf);window.open(wa('Quero pedir um orçamento.\nLugar: '+f.get('q-lugar')+'\nServiço: '+f.get('q-servico')),'_blank','noopener')});
