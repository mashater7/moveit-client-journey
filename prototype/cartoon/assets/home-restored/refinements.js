/* Specific advantages, a phone callback and a fleet browser for the cartoon home. */
(()=>{
 'use strict';
 const active=()=>document.documentElement.dataset.homeVisual==='cartoon';
 function init(){
  if(!document.body.hasAttribute('data-home-preview'))return;
  const process=document.querySelector('#how-we-work');if(!process)return;
  const lead=document.createElement('section');lead.id='cartoon-request';lead.className='cartoon-lead';lead.setAttribute('aria-labelledby','cartoon-lead-title');
  lead.innerHTML=`<div class="cartoon-lead-inner"><h2 id="cartoon-lead-title">Оставьте заявку на переезд</h2><form class="cartoon-lead-card cartoon-callback" novalidate>
   <img class="cartoon-mascot" src="assets/home-restored/mascots/clipboard.svg" width="130" height="114" alt="" aria-hidden="true">
   <div class="cartoon-callback-fields"><label class="cartoon-address-label" for="cartoon-callback-phone">Ваш телефон</label><div class="cartoon-callback-row"><input id="cartoon-callback-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="+7 (___) ___-__-__" required aria-describedby="cartoon-callback-error"><button class="cartoon-lead-button" type="submit">Оставить заявку</button></div><p class="error" id="cartoon-callback-error" role="alert" hidden>Укажите телефон, чтобы мы могли связаться с вами.</p></div>
   <div class="cartoon-callback-result" tabindex="-1" role="status" hidden><h3>Заявка подготовлена</h3><p data-callback-summary></p><button class="cartoon-lead-skip" type="button" data-callback-edit>Изменить телефон</button></div>
   <p class="cartoon-lead-demo">Прототип: заявка не отправляется.</p></form></div>`;
  process.after(lead);
  const form=lead.querySelector('form'),phone=form.elements.phone,error=lead.querySelector('.error'),fields=lead.querySelector('.cartoon-callback-fields'),result=lead.querySelector('.cartoon-callback-result'),draftKey='moveit-cartoon-callback-v2';
  try{const saved=JSON.parse(sessionStorage.getItem(draftKey)||'null');if(typeof saved?.phone==='string')phone.value=saved.phone.slice(0,30);}catch{}
  phone.addEventListener('input',()=>{error.hidden=true;phone.removeAttribute('aria-invalid');try{sessionStorage.setItem(draftKey,JSON.stringify({phone:phone.value}));}catch{}});
  form.addEventListener('submit',event=>{event.preventDefault();const value=phone.value.trim(),digits=value.replace(/\D/g,'');if(!/^[+\d\s().-]+$/.test(value)||digits.length<7||digits.length>15){error.hidden=false;phone.setAttribute('aria-invalid','true');phone.focus();return;}lead.querySelector('[data-callback-summary]').textContent='Телефон для связи: '+value+'. Детали переезда уточним при звонке.';fields.hidden=true;result.hidden=false;result.focus();});
  lead.querySelector('[data-callback-edit]').addEventListener('click',()=>{result.hidden=true;fields.hidden=false;phone.focus();});
  const final=document.createElement('div');final.className='cartoon-final-contact';final.setAttribute('role','region');final.setAttribute('aria-labelledby','cartoon-final-title');final.innerHTML='<h2 id="cartoon-final-title">Планируете переезд?</h2><div class="cartoon-final-actions"><a href="#cartoon-request">Оставить заявку</a><a href="tel:+74953624905">Позвонить +7 (495) 362-49-05</a></div>';document.querySelector('.site-footer').before(final);
  final.querySelector('a[href="#cartoon-request"]').addEventListener('click',()=>setTimeout(()=>{if(fields.hidden)lead.querySelector('[data-callback-edit]').click();phone.focus({preventScroll:true});},0));
  const content={manager:['Ваш переезд ведёт один менеджер','Он остаётся на связи. С ним согласуете состав работ и детали переезда.','Как согласуем детали','manager-phone'],time:['Подберём машину под ваш объём','Машина везёт только ваш заказ. Тип кузова и число рейсов определим по вашим вещам.','Как подбираем машину',null],care:['Выбирайте нужную помощь с вещами','Поручите упаковку команде, подготовьте вещи сами или разделите подготовку.','Что входит в упаковку','packing-kit'],estimate:['Состав сметы не меняется','Фиксируем согласованные работы, транспорт и материалы. Дополнительные работы сначала обсуждаем с вами. Оплата почасовая.','Что входит в смету','estimate-paper']};
  if(document.body.dataset.brand){
   content.manager[0]=document.querySelector('#at-panel-manager h3').textContent;
   content.manager[1]='С ним согласуете состав работ и детали переезда.';
  }
  const originals=[];
  for(const card of document.querySelectorAll('.benefit-card')){
   const h=card.querySelector('h3'),p=card.querySelector('.benefit-lead'),toggle=card.querySelector('summary'),[title,copy,label,art]=content[card.dataset.kind];
   originals.push({h,p,toggle,title,copy,label,oldTitle:h.innerHTML,oldCopy:p.innerHTML,oldToggle:toggle.innerHTML});
   if(art){const image=new Image();image.className='cartoon-benefit-illustration';image.src='assets/home-restored/mascots/'+art+'.svg';image.alt='';image.width=240;image.height=190;card.querySelector('.benefit-visual').append(image);}
   toggle.addEventListener('click',()=>{if(active())toggle.dataset.open=String(!toggle.parentElement.open);});
  }
  const planHeading=document.querySelector('#next-title'),oldPlan=planHeading.textContent;
  const arrows=new Map();
  function sync(){
   for(const item of originals){item.h.innerHTML=active()?item.title:item.oldTitle;item.p.innerHTML=active()?item.copy:item.oldCopy;item.toggle.innerHTML=active()?item.label:item.oldToggle;}planHeading.textContent=active()?'Рассчитаем ваш переезд':oldPlan;
   if(active()){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const node=walker.currentNode;if(/[↗→]/.test(node.data)&&!node.parentElement.closest('script,style,svg,textarea,.home-preview-tools,.canvas-note')){if(!arrows.has(node))arrows.set(node,node.data);node.data=node.data.replace(/[↗→]/g,'');}}}
   else for(const [node,text]of arrows)if(node.isConnected)node.data=text;
  }
  window.addEventListener('moveit-home-appearance',sync);sync();
  const fleetHost=document.querySelector('.benefit-card[data-kind=time] .benefit-visual');
  fleetHost.removeAttribute('aria-hidden');
  const fleet=document.createElement('div');fleet.className='cartoon-fleet';fleet.setAttribute('aria-label','Примеры типов машин');
  fleet.innerHTML='<div class="cartoon-fleet-track" tabindex="0" aria-label="Листать типы машин"></div><div class="cartoon-fleet-tabs" role="group" aria-label="Выбрать тип машины"></div><p class="cartoon-fleet-note">Примеры кузовов. Конкретную машину подберём под объём вещей и маршрут.</p>';
  const track=fleet.querySelector('.cartoon-fleet-track'),tabs=fleet.querySelector('.cartoon-fleet-tabs');
  const types=[{name:'Компактный фургон',load:'1,5 т',size:'4 × 2 × 2 м',length:3.8},{name:'Средний фургон',load:'3 т',size:'5 × 2,2 × 2,2 м',length:4.8},{name:'Большой фургон',load:'5 т',size:'6 × 2,4 × 2,5 м',length:5.8}];
  for(const [i,type]of types.entries()){
   const slide=document.createElement('figure');slide.className='cartoon-fleet-slide';slide.innerHTML='<canvas width="720" height="440" aria-label="Трёхмерная иллюстрация: '+type.name.toLowerCase()+'"></canvas><figcaption><strong>'+type.name+'</strong><span>'+type.size+'</span></figcaption>';track.append(slide);
   const button=document.createElement('button');button.type='button';button.textContent=type.load;button.setAttribute('aria-label',type.name+', пример грузоподъёмности '+type.load);button.setAttribute('aria-pressed',String(i===0));button.addEventListener('click',()=>track.scrollTo({left:i*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));tabs.append(button);
  }
  fleetHost.append(fleet);
  const select=()=>{const i=Math.max(0,Math.min(2,Math.round(track.scrollLeft/Math.max(1,track.clientWidth))));[...tabs.children].forEach((button,n)=>button.setAttribute('aria-pressed',String(n===i)));};
  track.addEventListener('scroll',select,{passive:true});track.addEventListener('keydown',event=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;event.preventDefault();const current=Math.round(track.scrollLeft/Math.max(1,track.clientWidth)),n=event.key==='Home'?0:event.key==='End'?2:Math.max(0,Math.min(2,current+(event.key==='ArrowRight'?1:-1)));tabs.children[n].click();});
  const script=document.createElement('script');script.src='assets/home-restored/fleet.js';script.onload=()=>window.moveitCartoonFleet?.init(fleet,types);document.body.append(script);
  window.dispatchEvent(new Event('moveit-cartoon-request-ready'));window.moveitCartoonRefinements={ready:true};
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0),{once:true});else setTimeout(init,0);
})();
