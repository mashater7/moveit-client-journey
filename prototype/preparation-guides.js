'use strict';
(() => {
 const guides=window.moveitPreparationGuides;if(!Array.isArray(guides))return;
 const section=document.getElementById('preparation');if(!section)return;
 const get=id=>document.getElementById(id),esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const featured=['office','documents','tech','furniture','boxes','access'];
 const covers={start:'planning',boxes:'boxes',furniture:'furniture',fragile:'fragile',tech:'tech',documents:'documents',access:'access','self-pack':'boxes',office:'office',arrival:'arrival',materials:'materials',glass:'fragile',art:'art'};
 const cover=guide=>window.moveitGalleryCovers?.[covers[guide.id]]||'assets/gallery/'+covers[guide.id]+'.svg';
 const ordered=[...featured.map(id=>guides.find(guide=>guide.id===id)).filter(Boolean),...guides.filter(guide=>!featured.includes(guide.id))];
 const groups={office:['office','documents'],plan:['start','access','arrival']};
 let activeFilter='all',expanded=false;
 function card(guide){return `<article class="editorial-card preparation-guide"><a class="editorial-card-link" href="#guide/${guide.id}" data-guide-origin="preparation"><div class="editorial-cover"><img src="${cover(guide)}" alt="" width="640" height="400" loading="lazy"><span aria-hidden="true">↗</span></div><div class="editorial-card-copy"><p class="editorial-category">${esc(guide.category)}</p><h3>${esc(guide.title)}</h3><p>${esc(guide.intro)}</p><span class="editorial-read">Читать совет <span aria-hidden="true">→</span></span></div></a></article>`;}
 function renderIndex(){const items=ordered.filter(guide=>activeFilter==='all'||(activeFilter==='packing'?![...groups.office,...groups.plan].includes(guide.id):groups[activeFilter]?.includes(guide.id)));get('preparation-featured').innerHTML=items.slice(0,6).map(card).join('');get('preparation-all').innerHTML=items.slice(6).map(card).join('');get('preparation-all').hidden=!expanded;const button=get('preparation-show-all');button.parentElement.hidden=items.length<=6;button.setAttribute('aria-expanded',String(expanded));button.textContent=expanded?'Показать меньше ↑':'Все советы ('+items.length+') ↓';section.querySelectorAll('[data-guide-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.guideFilter===activeFilter)));}
 section.querySelector('.preparation-filters').addEventListener('click',event=>{const button=event.target.closest('[data-guide-filter]');if(!button)return;activeFilter=button.dataset.guideFilter;expanded=location.hash==='#preparation';renderIndex();});
 function libraryMode(){expanded=location.hash==='#preparation';if(!location.hash.startsWith('#guide/')&&!expanded)activeFilter='all';renderIndex();get('preparation-show-all').textContent='Все советы (13) →';}libraryMode();window.addEventListener('hashchange',libraryMode);
 const externalReturn={apartment:'apartment.html#plan',office:'office.html#plan'}[new URLSearchParams(location.search).get('return')]||'';
 let returnTarget=externalReturn||'#preparation',returnGuide='',wasArticle=false;
 try{const remembered=sessionStorage.getItem('moveit-guide-return');if(!externalReturn&&['#office','#private','#preparation'].includes(remembered))returnTarget=remembered;}catch{}
 if(new URLSearchParams(location.search).get('view')==='discussion')document.body.classList.add('discussion-view');
 document.addEventListener('click',event=>{const link=event.target.closest('a[href^="#guide/"]');if(!link)return;returnTarget=link.dataset.guideOrigin==='office'?'#office':externalReturn||'#preparation';returnGuide=link.getAttribute('href');try{sessionStorage.setItem('moveit-guide-return',returnTarget);}catch{}if(link.closest('dialog'))link.closest('dialog').close();if(location.hash===returnGuide){event.preventDefault();show();}});
 const notes={access:'Разрешённые часы, доступ и правила могут различаться на двух объектах. Согласуйте их до заказа; желаемое время ещё не означает доступность этого времени.',materials:'Состав и количество материалов согласуйте с менеджером. Для ценных и нестандартных вещей отдельно обсудите подходящий способ защиты.', 'self-pack':'При самостоятельной упаковке Move IT вещи не страхует и заявляет отказ от ответственности за них. Точные условия договора согласуйте до заказа.'};
 function show(){
  const match=location.hash.match(/^#guide\/([a-z-]+)$/),guide=match&&guides.find(item=>item.id===match[1]);
  if(guide){
   wasArticle=true;section.querySelector('.preparation-heading').hidden=true;get('preparation-index').hidden=true;get('preparation-article').hidden=false;
   get('preparation-article-cover').src=cover(guide);get('preparation-article-category').textContent=guide.category;get('preparation-article-title').textContent=guide.title;get('preparation-article-intro').textContent=guide.intro;
   get('preparation-article-steps').replaceChildren(...guide.steps.map(step=>{const li=document.createElement('li');li.textContent=step;return li;}));get('preparation-article-note').textContent=notes[guide.id]||guide.note;
   const fromOffice=returnTarget==='#office',fromService=!!externalReturn;for(const id of ['preparation-return','preparation-return-bottom']){get(id).href=returnTarget;get(id).textContent=fromOffice?'← Вернуться к подготовке офиса':fromService?'← Вернуться к странице переезда':'← Все советы по переезду';}
   section.scrollIntoView({block:'start'});get('preparation-article-title').focus({preventScroll:true});
  }else{
   section.querySelector('.preparation-heading').hidden=false;get('preparation-index').hidden=false;get('preparation-article').hidden=true;
   if(location.hash==='#preparation'){section.scrollIntoView({block:'start'});get('preparation-title').focus({preventScroll:true});}
   else if(wasArticle&&location.hash==='#office'){
    const target=[...document.querySelectorAll('#office-story a[href^="#guide/"]')].find(a=>a.getAttribute('href')===returnGuide)||document.querySelector('#office-story [data-office-stage="prepare"]');requestAnimationFrame(()=>{target?.focus({preventScroll:true});target?.scrollIntoView({block:'center'});});
   }
   wasArticle=false;
  }
 }
 window.addEventListener('hashchange',show);show();
})();
