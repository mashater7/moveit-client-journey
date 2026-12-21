/* Preserve the source content while giving each direction its own full-page composition. */
(()=>{
 'use strict';
 const setup=()=>{
  const old=document.querySelector('#service-conditions-content');
  const benefits=document.createElement('div');benefits.className='direction-benefits';
  const leads={manager:'Состав работ и договорённости согласуете с одним человеком.',time:'Машина только под ваш заказ. Тип кузова и число рейсов определим по вашим вещам.',care:'Выберите упаковку компанией, самостоятельно или разделите подготовку.',estimate:'Покажем состав работ, транспорт и материалы. Оплата почасовая.'};
  ['manager','time','care','estimate'].forEach((kind,i)=>{
   const source=document.querySelector('#at-panel-'+kind);if(!source)return;
   const card=document.createElement('article');card.className='benefit-card';card.dataset.kind=kind;
   const visual=document.createElement('div');visual.className='benefit-visual';visual.setAttribute('aria-hidden','true');
   const art=source.querySelector('.benefit-art');if(art)visual.append(art.cloneNode(true));
   const num=document.createElement('span');num.className='benefit-number';num.textContent=String(i+1).padStart(2,'0');
   const h=document.createElement('h3');h.textContent=source.querySelector('h3').textContent;
   const p=document.createElement('p');p.className='benefit-lead';p.textContent=leads[kind];
   const detail=document.createElement('details');detail.className='benefit-details';
   const summary=document.createElement('summary');summary.textContent='Условия подробнее';
   const copy=source.cloneNode(true);copy.className='benefit-detail-copy';copy.removeAttribute('hidden');copy.removeAttribute('id');copy.removeAttribute('role');copy.removeAttribute('aria-labelledby');copy.removeAttribute('tabindex');
   copy.querySelectorAll('.at-panel-top,.benefit-art').forEach(e=>e.remove());
   copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
   detail.append(summary,copy);card.append(visual,num,h,p,detail);benefits.append(card);
  });
  if(old){old.hidden=true;old.after(benefits);}
  // An actual supplied project photograph belongs only to the client case.
  const media=document.querySelector('.project-media');if(media){media.removeAttribute('role');media.removeAttribute('aria-label');media.replaceChildren();const image=new Image();image.src='assets/mvideo-project.jpg';image.alt='Офис из предоставленных материалов корпоративного проекта М.Видео';image.width=1200;image.height=700;image.loading='lazy';media.append(image);}
  document.documentElement.classList.add('complete-directions');
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();

/* Cartoon-only refinements load after the original planners have initialized. */
(()=>{const script=document.createElement("script");script.src="assets/home-restored/refinements.js?v=compact-v1";script.defer=true;document.body.append(script);})();

/* Bind Russian prepositions to the next word without changing the actual copy. */
(()=>{
 'use strict';
 function setup(){
  if(!document.body.hasAttribute('data-home-preview'))return;
  const prep='(?:[ВвКкСсУуОоИиАа]|[Нн]а|[Пп]о|[Ии]з|[Зз]а|[Оо]т|[Дд]о|[Нн]е|[Нн]о|[Дд]ля|[Пп]ри|[Бб]ез|[Пп]од|[Нн]ад|[Пп]еред|[Ии]ли)';
  const pattern=new RegExp('(^|[\\s(«])((?:'+prep+'[ \\t]+)+[^\\s<>]+)','g');
  let pending=false;
  function apply(){
   pending=false;if(document.documentElement.dataset.homeVisual!=='cartoon')return;
   const nodes=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){
    const node=walker.currentNode,parent=node.parentElement;
    if(!node.data.trim()||!parent||parent.closest('script,style,textarea,svg,code,.cartoon-glue,.home-preview-tools,.canvas-note'))continue;
    if(parent.closest('h1,h2,h3,h4,p,.facts li,.faq-item-title'))nodes.push(node);
   }
   for(const node of nodes){
    const text=node.data;pattern.lastIndex=0;let match,last=0,found=false;const fragment=document.createDocumentFragment();
    while((match=pattern.exec(text))){found=true;const start=match.index+match[1].length;fragment.append(text.slice(last,start));const span=document.createElement('span');span.className='cartoon-glue';span.textContent=match[2];fragment.append(span);last=start+match[2].length;}
    if(found){fragment.append(text.slice(last));node.replaceWith(fragment);}
   }
  }
  function schedule(){if(!pending){pending=true;queueMicrotask(apply);}}
  new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true});
  window.addEventListener('moveit-home-appearance',schedule);schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();

/* Reference-specific composition and reading progress, independent of form state. */
(()=>{
 'use strict';
 function init(){
  if(!document.body.hasAttribute('data-home-preview'))return;
  const services=document.querySelector('#move-types');
  const image=(pose,cls)=>{const img=new Image();img.src='assets/home-restored/mascots/'+pose+'.svg';img.className='cartoon-mascot '+(cls||'');img.alt='';img.width=220;img.height=185;img.setAttribute('aria-hidden','true');return img;};
  services.append(image('piano'));
  const process=document.createElement('section');process.className='cartoon-process';process.id='how-we-work';process.setAttribute('aria-labelledby','cartoon-process-title');
  const heading=document.createElement('div');heading.className='cartoon-process-heading';heading.innerHTML='<h2 id="cartoon-process-title">Как мы работаем</h2>';heading.append(image('clipboard'));
  const steps=[
   ['Обсудим переезд','Уточним, что перевозим, когда и какая помощь нужна.'],
   ['Согласуем работы и смету','Обсудим состав работ, транспорт и материалы. Оплата почасовая.'],
   ['Подготовим вещи','Упаковку можно поручить Move IT, сделать самостоятельно или разделить подготовку.'],
   ['Перевезём','Выделим машину под ваш заказ. Заранее согласуем маршрут и доступ по адресам.'],
   ['Поможем на новом месте','Разгрузим и выполним согласованные работы с мебелью. Личные вещи из коробок вы разложите сами.']
  ];
  const list=document.createElement('ol');list.className='cartoon-process-list';
  steps.forEach(([title,copy])=>{const row=document.createElement('li');row.className='cartoon-process-step';const check=document.createElementNS('http://www.w3.org/2000/svg','svg');check.setAttribute('viewBox','0 0 24 24');check.classList.add('cartoon-process-check');check.setAttribute('aria-hidden','true');check.innerHTML='<path d="M5 12l5 6L20 5" pathLength="1"/>';const text=document.createElement('div');const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=copy;text.append(h,p);row.append(check,text);list.append(row);});
  process.append(heading,list);services.after(process);
  const clients=document.querySelector('.client-projects'),clientOrigin=document.createComment('Original client section position');clients.before(clientOrigin);
  const clientRail=clients.querySelector('.client-marquee');clientRail.tabIndex=0;
  clientRail.addEventListener('keydown',event=>{
   if(document.documentElement.dataset.homeVisual!=='cartoon'||!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();clientRail.scrollBy({left:event.key==='ArrowRight'?184:-184,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  });
  const motion=matchMedia('(prefers-reduced-motion:reduce)');let visible=false,pending=false;
  const quoteTitle=document.querySelector('#quote-ribbon-title'),quoteOriginal=[...quoteTitle.childNodes].map(node=>node.cloneNode(true)),quoteExample=document.querySelector('.quote-ribbon-demo');
  function draw(){pending=false;const active=document.documentElement.dataset.homeVisual==='cartoon';if(!active)return;for(const row of list.children){const r=row.getBoundingClientRect();const value=motion.matches?1:Math.max(0,Math.min(1,(innerHeight*.58-r.top)/Math.min(95,r.height)));row.style.setProperty('--check-progress',value.toFixed(3));}}
  function schedule(){if(!pending&&(visible||motion.matches)){pending=true;requestAnimationFrame(draw);}}
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{rootMargin:'150px'}).observe(process);
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});motion.addEventListener('change',draw);
  function sync(){
   const hero=document.querySelector('.home-cartoon');if(hero)hero.src='assets/home-restored/box-mover.png';
   const active=document.documentElement.dataset.homeVisual==='cartoon';
   if(active){if(services.nextElementSibling!==clients)services.after(clients);quoteTitle.textContent='Подготовим расчёт переезда';}
   else{if(clientOrigin.nextElementSibling!==clients)clientOrigin.after(clients);quoteTitle.replaceChildren(...quoteOriginal.map(node=>node.cloneNode(true)));}
   quoteExample.hidden=active;
   draw();
  }
  window.addEventListener('moveit-home-appearance',sync);sync();
  const quizCaption=document.createElement('p');quizCaption.className='cartoon-reference-caption';quizCaption.textContent='Ваш переезд';document.querySelector('#plan .journey-heading h2').before(quizCaption);
  function addQuizMascot(){const wizard=document.querySelector('.journey-wizard');if(!wizard)return false;if(!wizard.querySelector(':scope>.cartoon-mascot'))wizard.prepend(image('clipboard'));const quick=document.querySelector('.cartoon-quick-request');if(quick)wizard.after(quick);return true;}
  if(!addQuizMascot()){const observer=new MutationObserver(()=>{if(addQuizMascot())observer.disconnect();});observer.observe(document.querySelector('#plan'),{childList:true});}
  window.moveitCartoonReference={get progress(){return[...list.children].map(row=>Number(row.style.getPropertyValue('--check-progress'))||0);},update:draw};
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Mobile cartoon presentation. The existing planner still owns every answer. */
(()=>{
 'use strict';
 function setup(){
  const tools=document.querySelector('.home-preview-tools'),home=document.querySelector('#home');
  if(!tools||!home)return;
  const marker=document.createComment('Original position of the design controls');
  tools.before(marker);
  const mobile=matchMedia('(max-width:740px)');
  const dock=document.createElement('nav');dock.className='cartoon-mobile-dock';
  dock.setAttribute('aria-label','Связаться с Move IT');
  const call=document.createElement('a');call.href=document.querySelector('.header-phone').href;call.textContent='Позвонить';
  const plan=document.createElement('a');plan.href='#request-dialog';plan.textContent='Оставить заявку';
  plan.addEventListener('click',event=>{event.preventDefault();document.querySelector('#header-request').click();});
  dock.append(call,plan);document.body.append(dock);
  const rail=document.querySelector('.visual-type-grid');
  const controls=document.createElement('nav');controls.className='cartoon-service-controls';controls.setAttribute('aria-label','Просмотр услуг');
  const previous=document.createElement('button'),next=document.createElement('button');
  previous.type=next.type='button';previous.textContent='←';next.textContent='→';
  previous.setAttribute('aria-label','Предыдущая услуга');next.setAttribute('aria-label','Следующая услуга');
  controls.append(previous,next);rail.after(controls);
  function updateRail(){previous.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4;}
  for(const [button,sign] of [[previous,-1],[next,1]])button.addEventListener('click',()=>{
   const card=rail.querySelector('.visual-type');
   rail.scrollBy({left:sign*(card.getBoundingClientRect().width+18),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  });
  rail.addEventListener('scroll',updateRail,{passive:true});
  rail.addEventListener('focusin',event=>{
   if(!mobile.matches||document.documentElement.dataset.homeVisual!=='cartoon')return;
   const card=event.target.closest('.visual-type');if(!card)return;
   rail.scrollTo({left:rail.scrollLeft+card.getBoundingClientRect().left-rail.getBoundingClientRect().left-3,behavior:'instant'});
  });
  function sync(){
   const active=mobile.matches&&document.documentElement.dataset.homeVisual==='cartoon';
   if(active){const note=document.querySelector('.canvas-note');if(tools.nextElementSibling!==note)note.before(tools);}
   else if(marker.nextSibling!==tools)marker.after(tools);
   const hero=document.querySelector('#main').getBoundingClientRect();
   const duplicate=[document.querySelector('#plan'),document.querySelector('#cartoon-request'),document.querySelector('.cartoon-final-contact')].filter(Boolean).some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;});
   dock.hidden=!active||hero.bottom>1||duplicate;controls.hidden=!active;
   updateRail();
  }
  mobile.addEventListener('change',sync);window.addEventListener('moveit-home-appearance',sync);
  // A one-pixel tolerance covers fractional section edges after scrollTo/focus.
  const planningObserver=new IntersectionObserver(sync,{threshold:0,rootMargin:'-1px 0px 0px 0px'});
  for(const selector of ['#main','#plan'])planningObserver.observe(document.querySelector(selector));
  window.addEventListener('moveit-cartoon-request-ready',()=>{for(const selector of ['#cartoon-request','.cartoon-final-contact'])planningObserver.observe(document.querySelector(selector));sync();});
  window.addEventListener('resize',sync,{passive:true});sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();

/* A short request uses the original draft and request handlers. */
(()=>{
 'use strict';
 function setup(){
  const form=document.querySelector('#request-form'),dialog=document.querySelector('#request-dialog');
  if(!form||!dialog||!document.querySelector('.home-preview-tools'))return;
  const field=document.createElement('div');field.className='cartoon-request-contact';
  field.innerHTML='<label class="field-label" for="cartoon-contact">Ваш телефон</label><input id="cartoon-contact" name="contact" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" aria-describedby="cartoon-contact-error" placeholder="+7 (___) ___-__-__"><p id="cartoon-contact-error" class="error" role="alert" hidden>Укажите телефон для связи.</p>';
  form.querySelector('.form-actions').before(field);
  const input=field.querySelector('input'),error=field.querySelector('.error');
  const task=form.querySelector('#task'),taskLabel=form.querySelector('label[for=task]'),submit=form.querySelector('button[type=submit]');
  const original={label:taskLabel.textContent,placeholder:task.placeholder,submit:submit.textContent};
  const help=document.createElement('p');help.className='cartoon-request-help';help.textContent='Дату, объём и условия уточним перед расчётом.';task.after(help);
  const review=document.createElement('details');review.className='cartoon-request-details';
  const summary=document.createElement('summary');summary.textContent='Выбранные работы';review.append(summary);
  const reviews=[form.querySelector('#private-request-review'),form.querySelector('#office-request-review')].filter(Boolean);
  form.querySelector('.kind').after(review);reviews.forEach(e=>review.append(e));
  const reply=document.createElement('p');reply.className='cartoon-request-contact';reply.hidden=true;
  document.querySelector('#result .summary').append(reply);
  const quick=document.createElement('button');quick.type='button';quick.className='cartoon-quick-request';quick.textContent='Оставить заявку';
  quick.addEventListener('click',()=>document.querySelector('#header-request').click());
  document.querySelector('#plan .journey-heading>div').append(quick);
  const call=document.createElement('a');call.className='cartoon-dialog-call';call.href='tel:+74953624905';call.textContent='Позвонить';form.querySelector('.form-actions').append(call);
  function sync(){
   const active=document.documentElement.dataset.homeVisual==='cartoon';
   input.disabled=!active;input.required=active;field.hidden=!active;
   taskLabel.textContent=active?'Опишите переезд':original.label;
   task.placeholder=active?'Что перевозим, откуда и куда? Дату можно уточнить позже.':original.placeholder;
   submit.textContent=active?'Оставить заявку на смету':original.submit;
   const state=window.moveitHomeWizard?.state;
   const kind=form.querySelector('input[name=kind]:checked')?.value||state?.branch;
   const chosen=kind==='private'?state?.private&&(state.private.preparation||state.private.disassembly||state.private.assembly||state.private.fromFloor||state.private.toFloor||state.private.fromLift!=='unknown'||state.private.toLift!=='unknown'):state?.office&&(state.office.disassembly||state.office.marking||state.office.assembly||state.office.placement||state.office.multiSource||state.office.timePreference||form.querySelector('#office-request-scale')?.value!=='unknown'||form.querySelector('#office-request-packing')?.value!=='unknown');
   review.hidden=reviews.every(e=>e.hidden)||(active&&!chosen);
   if(!active)review.open=true;
   else if(!dialog.open)review.open=false;
  }
  const observer=new MutationObserver(sync);reviews.forEach(e=>observer.observe(e,{attributes:true,attributeFilter:['hidden']}));
  dialog.addEventListener('close',()=>{review.open=false;error.hidden=true;input.removeAttribute('aria-invalid');});
  window.addEventListener('moveit-home-appearance',sync);
  input.addEventListener('input',()=>{error.hidden=true;input.removeAttribute('aria-invalid');});
  form.addEventListener('submit',event=>{
   if(document.documentElement.dataset.homeVisual!=='cartoon')return;
   const contact=input.value.trim();
   const valid=/^[+\d\s().-]+$/.test(contact)&&contact.replace(/\D/g,'').length>=7&&contact.replace(/\D/g,'').length<=15;
   if(!valid){event.preventDefault();event.stopImmediatePropagation();error.hidden=false;input.setAttribute('aria-invalid','true');input.focus();return;}
   reply.textContent='Для связи: '+contact;reply.hidden=false;
  },true);
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
