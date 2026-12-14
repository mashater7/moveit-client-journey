/* Feedback 14.12: preserve the existing routes and brand; give the benefits
 * a stronger vertical selector, a scene-based contact ribbon and a distinct fleet section. */
(()=>{
 'use strict';
 const base=new URL('.',document.currentScript.src),assets=new URL('../',base);
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('feedback.css?v=feedback1',base);document.head.append(css);
 const renderScene=state=>window.moveitSceneIllustration?.({stage:'prepare',preparation:'company',...state},38)||'';
 const photos={prepare:'hero-photo-concepts/photos/packing.jpg',transport:'moving-photo-picks/loading-5025669.jpg',place:'hero-photo-concepts/photos/home-alternative.jpg',manager:'moving-photo-picks/team-4487512.jpg'};
 const photo=(key,alt)=>`<img src="${new URL(photos[key],assets)}" alt="${alt}" loading="lazy">`;
 let current='';
 const benefits=document.querySelector('#service-conditions-content');
 benefits.querySelectorAll('.at-panel').forEach(panel=>{const media=document.createElement('div');media.className='feedback-benefit-media';media.setAttribute('aria-hidden','true');panel.append(media);});
 const ribbon=document.querySelector('.quote-ribbon'),ribbonArt=document.createElement('div');ribbonArt.className='feedback-ribbon-art';ribbonArt.setAttribute('aria-hidden','true');ribbon.prepend(ribbonArt);
 const fleet=document.createElement('section');fleet.id='our-vehicles';fleet.className='feedback-fleet';fleet.setAttribute('aria-labelledby','fleet-title');
 fleet.innerHTML='<div class="feedback-fleet-heading"><h2 id="fleet-title">Наши машины</h2><p>Подберём кузов под ваши вещи и маршрут. В машине — только ваш заказ.</p></div><div class="feedback-fleet-list">'+[['Компактный кузов','Когда вещей немного'],['Удлинённый кузов','Для длинной мебели'],['Вместительный кузов','Для офиса и большого объёма']].map(([title,text],i)=>`<article><div class="feedback-fleet-art" data-fleet-art="${i}"></div><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')+'</div><p class="feedback-fleet-note">Иллюстративные варианты кузова. Конкретную машину, вместимость и число рейсов согласуем при расчёте.</p>';
 document.querySelector('#customer-reviews').before(fleet);
 const transportExamples=document.querySelector('#at-panel-time .vehicle-examples');if(transportExamples){const examples=[...transportExamples.querySelectorAll('svg')];fleet.querySelectorAll('[data-fleet-art]').forEach((slot,i)=>{if(examples[i])slot.append(examples[i].cloneNode(true));});transportExamples.remove();}
 const fleetOption=document.createElement('option');fleetOption.value='our-vehicles';fleetOption.textContent='Наши машины';document.querySelector('#site-section').append(fleetOption);
 const libraryLink=document.querySelector('.site-footer-links')||document.querySelector('footer nav');
 if(libraryLink){const a=document.createElement('a');a.href='#our-vehicles';a.textContent='Наши машины';libraryLink.append(a);}
 function refresh(){
  const state=window.__siteDesignState||{},isPhoto=document.body.dataset.visualKind==='photo';
  const signature=state.direction+'|'+isPhoto;if(current===signature)return;current=signature;
  const version={impeccable:'1',taste:'2',hallmark:'3'}[state.direction]||'1';document.body.dataset.feedbackVersion=version;
  document.querySelectorAll('#site-direction option').forEach((o,i)=>o.textContent='Версия '+(i+1));
  document.querySelector('#move-types-title').textContent='Мы организуем переезды';document.querySelector('#conditions-title').textContent='Наши преимущества';document.querySelector('#customer-reviews-title').textContent='Наши отзывы';
  document.querySelectorAll('#site-section option').forEach(o=>{if(o.value==='service-conditions')o.textContent='Преимущества';});
  benefits.querySelectorAll('.at-panel').forEach(panel=>{const kind=panel.id.replace('at-panel-',''),stage=kind==='time'?'transport':'prepare';panel.querySelector('.feedback-benefit-media').innerHTML=isPhoto?photo(kind==='manager'?'manager':stage,'Реальная фотография работ по переезду'):renderScene({stage,office:kind==='manager'||kind==='estimate'});});
  ribbonArt.innerHTML=isPhoto?photo('transport','Погрузка вещей в автомобиль'):renderScene({stage:'transport'});
  document.querySelector(`button[data-rail-style="${version==='2'?'light':version==='3'?'line':'solid'}"]`)?.click();
 }
 window.addEventListener('site-design-change',()=>{current='';refresh();});refresh();
})();
