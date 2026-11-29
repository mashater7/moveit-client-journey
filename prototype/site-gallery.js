'use strict';
(() => {
 const root=document.getElementById('questions');if(!root)return;
 const byId=id=>document.getElementById(id),escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cover=name=>window.moveitGalleryCovers?.[name]||'assets/gallery/'+name+'.svg';
 const answers=[
  {id:'cost',category:'Стоимость',cover:'cost',title:'Из чего складывается стоимость?',intro:'Из состава работ, транспорта, материалов и оплачиваемого времени.',body:["Оплата почасовая. Состав работ и условия по адресам согласуем до переезда. Такелаж рассчитывается индивидуально."]},
  {id:'estimate',category:'Заявка',cover:'planning',title:'Можно начать без точного объёма?',intro:'Да. Для первого обращения достаточно описать задачу и нужную помощь.',body:["Можно начать с общего описания. Отметьте известные условия, остальное уточнит менеджер. Для крупного объекта предусмотрены осмотр и индивидуальная смета."]},
  {id:'changes',category:'Планирование',cover:'changes',title:'Что может изменить расчёт?',intro:'Другой объём имущества, состав работ или условия маршрута.',body:["Влияют и условия доступа: дополнительные адреса, часы погрузки и разгрузки, пропуска и лифты. Изменения задачи обсудим до согласования расчёта."]},
  {id:'access',category:'Доступ',cover:'access',title:'А если лифт или въезд недоступны?',intro:'Сообщите об ограничениях заранее — по каждому адресу.',body:["Часы работ, въезд и лифты уточняются по каждому адресу. Выше второго этажа для подъёма нужен подходящий лифт. Возможность переезда с выбранными ограничениями согласуем заранее."]}
 ];
 window.moveitFaqEntries=answers;
 byId('questions-gallery').innerHTML=answers.map(item=>`<details class="faq-item" id="faq-${item.id}" data-question="${item.id}"><summary><span class="faq-item-category">${escape(item.category)}</span><span class="faq-item-title">${escape(item.title)}</span><span class="faq-item-toggle" aria-hidden="true">+</span></summary><div class="faq-item-answer"><p class="faq-answer-intro">${escape(item.intro)}</p>${item.body.map(text=>`<p>${escape(text)}</p>`).join('')}<a href="#plan">Обсудить условия моего переезда ↗</a></div></details>`).join('');
 function show(){const id=location.hash.match(/^#answer\/([a-z-]+)$/)?.[1],item=answers.find(a=>a.id===id);if(item){const detail=byId('faq-'+id);detail.open=true;detail.scrollIntoView({block:'center'});detail.querySelector('summary').focus({preventScroll:true});}else if(location.hash==='#questions'){root.scrollIntoView({block:'start'});byId('questions-title').focus({preventScroll:true});}}
 window.addEventListener('hashchange',show);show();
})();
