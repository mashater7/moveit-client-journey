/* Visual composition only: business copy, links, inputs and original handlers remain. */
(()=>{
 'use strict';
 const photoRoot='assets/home-restored/photos/';
 function picture(src,alt){const img=new Image();img.src=photoRoot+src+'.jpg';img.alt=alt;img.width=1400;img.height=1800;img.loading='lazy';return img;}
 function makeArt(kind){
  const art=document.createElement('div');art.className='benefit-art benefit-art-'+kind;art.setAttribute('aria-hidden','true');
  if(kind==='care'){art.append(picture('7464708',''));return art;}
  if(kind==='time'){art.append(picture('7464662',''));return art;}
  if(kind==='manager')art.innerHTML='<div class="job-sheet"><span>MOVE IT.</span><strong>Ваш переезд</strong><div><i>01</i><b>Состав работ</b></div><div><i>02</i><b>Условия адресов</b></div><div><i>03</i><b>Смета</b></div><em>Менеджер на связи</em></div><div class="job-stamp">↗</div>';
  if(kind==='estimate')art.innerHTML='<div class="estimate-sheet"><span>MOVE IT. / Смета</span><strong>Из чего<br>складывается расчёт</strong><div><b>Работы</b><i></i></div><div><b>Транспорт</b><i></i></div><div><b>Материалы</b><i></i></div><p>Оплата почасовая</p></div>';
  return art;
 }
 function setup(){
  const privateArt=document.querySelector('[data-service-link=private] .type-art');
  const officeArt=document.querySelector('[data-service-link=office] .type-art');
  privateArt?.replaceChildren(picture('7464731','Стоковый снимок: маркировка коробки перед перевозкой'));
  officeArt?.replaceChildren(picture('7217856','Стоковый снимок: подготовка коробки с офисными вещами'));
  const archive=document.querySelector('[data-service-link=archive] .type-art');
  if(archive){archive.replaceChildren();const folders=document.createElement('div');folders.className='archive-folders';folders.setAttribute('aria-hidden','true');folders.innerHTML='<i></i><i></i><i></i><b>Документы<br>и архивы</b>';archive.append(folders);}
  document.querySelectorAll('.visual-type').forEach((card,i)=>{const n=document.createElement('span');n.className='service-number';n.textContent=String(i+1).padStart(2,'0');n.setAttribute('aria-hidden','true');card.querySelector('.type-copy')?.prepend(n);});
  // Static customer proof gives all three logos equal visibility; the old pause control is unnecessary.
  const motion=document.querySelector('#client-motion');if(motion)motion.hidden=true;
  for(const kind of ['manager','time','care','estimate']){
   const panel=document.querySelector('#at-panel-'+kind);if(!panel)continue;
   panel.append(makeArt(kind));
  }
  document.querySelectorAll('.at-tab').forEach((tab,i)=>{const n=document.createElement('i');n.className='condition-number';n.textContent=String(i+1).padStart(2,'0');n.setAttribute('aria-hidden','true');tab.prepend(n);});
  function decorateArticles(){
   document.querySelectorAll('.preparation-guide .editorial-cover:not([data-designed])').forEach((cover,i)=>{
    cover.dataset.designed='true';const label=cover.closest('article').querySelector('.editorial-category')?.textContent||'Переезд';
    const graphic=document.createElement('div');graphic.className='article-paper';graphic.setAttribute('aria-hidden','true');
    const brand=document.createElement('span');brand.textContent='MOVE IT. / Советы';const title=document.createElement('strong');title.textContent=label;
    const lines=document.createElement('i'),number=document.createElement('b');number.textContent=String(i+1).padStart(2,'0');graphic.append(brand,title,lines,number);cover.append(graphic);
   });
  }
  decorateArticles();const articles=document.querySelector('#preparation');if(articles)new MutationObserver(decorateArticles).observe(articles,{childList:true,subtree:true});
  const frame=document.querySelector('#apartment-journey-frame');
  function syncFrame(){frame?.contentWindow?.postMessage({type:'moveit-home-palette',palette:window.moveitHomeAppearance.state.palette},location.protocol==='file:'?'*':location.origin);}
  frame?.addEventListener('load',syncFrame);window.addEventListener('moveit-home-appearance',syncFrame);syncFrame();
  window.__homeSectionsReady=true;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
