'use strict';
(() => {
 const kind=document.body.dataset.serviceKind;if(!['private','office'].includes(kind))return;
 const dialog=document.getElementById('request-dialog'),floating=document.getElementById('header-request'),hero=document.getElementById('main'),form=document.getElementById('request-form');
 const radio=form.querySelector('[name="kind"][value="'+kind+'"]');radio.checked=true;form.dispatchEvent(new Event('change',{bubbles:true}));
 const lockDirection=()=>{radio.checked=true;form.querySelector('fieldset.kind').hidden=true;};lockDirection();document.querySelectorAll('#open-request,#header-request,#section-request').forEach(button=>button.addEventListener('click',lockDirection));
 const names={office:'Офисный переезд',archive:'Переезд архива'};
 const description=document.querySelector('#main .offer p');
 const originalDescription=description.textContent;
 function showIntent(intent){
  description.textContent=originalDescription;
  if(intent==='archive'){
   const line=document.createElement('strong');
   line.textContent='Перемещение от полки к полке';
   description.replaceChildren(line, document.createElement('br'), 'Упаковка, маркировка и перевозка документов.');
  }
  document.querySelectorAll('[data-service-intent]').forEach(button=>{const selected=button.dataset.serviceIntent===intent;button.setAttribute('aria-pressed',String(selected));button.querySelector('.service-task-mark').textContent=selected?'Выбрано':'Выбрать задачу';});if(kind==='office'&&names[intent])document.querySelector('#service-title .small').textContent={office:'офиса',archive:'архива'}[intent];}
 if(kind==='office'){const intent=new URLSearchParams(location.search).get('task');if(Object.hasOwn(names,intent)&&document.getElementById('office-story').dataset.moveIntent!==intent)document.dispatchEvent(new CustomEvent('moveit-office-intent',{detail:{intent}}));showIntent(document.getElementById('office-story').dataset.moveIntent||'office');}
 document.querySelectorAll('[data-service-intent]').forEach(button=>button.addEventListener('click',()=>{const intent=button.dataset.serviceIntent;if(!Object.hasOwn(names,intent))return;document.dispatchEvent(new CustomEvent('moveit-office-intent',{detail:{intent}}));showIntent(intent);const url=new URL(location.href);url.searchParams.set('task',intent);url.hash='plan';history.replaceState(null,'',url);document.getElementById('plan').scrollIntoView({block:'start'});}));
 document.querySelectorAll('[data-service-request]').forEach(button=>button.addEventListener('click',()=>document.getElementById('section-request').click()));
 document.addEventListener('click',event=>{const link=event.target.closest('a[href^="#guide/"]');if(!link)return;if(!/^#guide\/[a-z-]+$/.test(link.getAttribute('href')))return;event.preventDefault();location.href='prototype-one-page.html?return='+(kind==='private'?'apartment':'office')+link.getAttribute('href');});
 let restore=false;floating.addEventListener('click',event=>{if(event.isTrusted)restore=true;});
 function updateFloating(){const plan=document.getElementById('plan').getBoundingClientRect();floating.hidden=hero.getBoundingClientRect().bottom>0||dialog.open||(plan.top<innerHeight&&plan.bottom>0);}
 dialog.addEventListener('close',()=>{updateFloating();if(restore){(!floating.hidden?floating:document.getElementById('hero-plan')).focus();restore=false;}});
 new IntersectionObserver(updateFloating,{threshold:0}).observe(hero);new MutationObserver(updateFloating).observe(dialog,{attributes:true,attributeFilter:['open']});window.addEventListener('scroll',updateFloating,{passive:true});window.addEventListener('resize',updateFloating);updateFloating();
})();
