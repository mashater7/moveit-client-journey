'use strict';
(() => {
  const root=document.querySelector('#office-story');
  if(!root)return;
  const form=document.querySelector('#request-form');
  const task=form.querySelector('#task');
  const storageKey='moveit-office-journey-v1';
  const scaleLabels={unknown:'Масштаб пока уточняется',small:'Небольшой офис',complex:'Крупный или сложный объект'};
  const packingLabels={unknown:'Подготовку уточним вместе',company:'Упаковку поручим Move IT',self:'Самостоятельная упаковка',partial:'Часть вещей подготовим сами'};
  const packingNotes={unknown:'Состав подготовки и условия согласуем до заказа.',company:'Доступна услуга страхования. Стоимость и условия согласуются отдельно.',self:'Move IT не страхует самостоятельно упакованные вещи и, по заявленному условию компании, не несёт за них ответственность. Согласуйте требования к упаковке и условия договора до заказа.',partial:'Определим, кто готовит каждую группу вещей. Страхование и ответственность уточняются по согласованному составу.'};
  let storageAvailable=true;let saved={};try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}')||{};}catch{storageAvailable=false;}
  const text=value=>typeof value==='string'?value:'';
  const state={scale:Object.hasOwn(scaleLabels,saved.scale)?saved.scale:'unknown',packing:Object.hasOwn(packingLabels,saved.packing)?saved.packing:'unknown',access:text(saved.access).slice(0,1200),drafts:{private:text(saved.drafts?.private),office:text(saved.drafts?.office)},seen:{private:saved.seen?.private===true,office:saved.seen?.office===true}};
  function updateDraftNotice(){const notice=form.querySelector('.oj-draft-notice');if(notice)notice.textContent=storageAvailable?' Черновики квартиры и офиса сохраняются отдельно в этой вкладке; при закрытии вкладки сохранение не гарантируется.':' Хранилище браузера недоступно: черновик сохранится только пока страница открыта. Скопируйте описание перед перезагрузкой.';}
  const persist=()=>{try{sessionStorage.setItem(storageKey,JSON.stringify(state));storageAvailable=true;}catch{storageAvailable=false;}updateDraftNotice();};
  const template=document.querySelector('#office-request-fields-template');
  form.querySelector('.form-actions').before(template.content.cloneNode(true));
  const fields=form.querySelector('#office-request-fields');
  const scale=fields.querySelector('#office-request-scale');
  const packing=fields.querySelector('#office-request-packing');
  const access=fields.querySelector('#office-request-access');
  const details=document.createElement('p');details.id='office-result-details';details.hidden=true;
  document.querySelector('#result .summary').append(details);
  let activeKind=null;
  function render(){
    root.querySelectorAll('[data-office-scale]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.officeScale===state.scale)));
    document.querySelector('#office-scope-note').textContent=state.scale==='complex'?'Для крупного или сложного объекта предусмотрены осмотр, индивидуальная смета, план этапов и бригадир. Условия осмотра обсудим с менеджером.':state.scale==='small'?'Даже для небольшого офиса уточняем имущество, время и доступ по обоим адресам. Оплата почасовая; состав и условия расчёта согласуем.':'Начните с того, что уже известно. Масштаб, состав помощи и необходимость осмотра уточним.';
    scale.value=state.scale;packing.value=state.packing;access.value=state.access;
    fields.querySelector('#office-request-packing-note').textContent=packingNotes[state.packing];
  }
  const kind=()=>form.querySelector('input[name="kind"]:checked')?.value||null;
  function saveTask(){if(activeKind){state.drafts[activeKind]=task.value;state.seen[activeKind]=true;persist();}}
  function enterKind(opening=false){
    const next=kind();
    if(next!==activeKind){
      if(!opening)saveTask();
      if(next){if(state.seen[next])task.value=state.drafts[next];else if(activeKind&&!opening)task.value='';}
      activeKind=next;
    }else if(opening&&next&&state.seen[next])task.value=state.drafts[next];
    fields.hidden=next!=='office';
    if(next){state.drafts[next]=task.value;state.seen[next]=true;persist();}
  }
  document.querySelectorAll('#open-request,#header-request').forEach(button=>{
    button.addEventListener('click',()=>{saveTask();const next=document.querySelector('#office').hidden?'private':'office';if(activeKind&&activeKind!==next)task.value='';},true);
    button.addEventListener('click',()=>{const next=document.querySelector('#office').hidden?'private':'office';form.querySelector('input[name="kind"][value="'+next+'"]').checked=true;enterKind(true);render();});
  });
  form.addEventListener('change',event=>{if(event.target.name==='kind')enterKind();});
  task.addEventListener('input',saveTask);
  root.querySelectorAll('[data-office-scale]').forEach(button=>button.addEventListener('click',()=>{state.scale=button.dataset.officeScale;render();persist();}));
  scale.addEventListener('change',()=>{state.scale=scale.value;render();persist();});
  packing.addEventListener('change',()=>{state.packing=packing.value;render();persist();});
  access.addEventListener('input',()=>{state.access=access.value;persist();});
  root.querySelectorAll('[data-office-request]').forEach(button=>button.addEventListener('click',()=>document.querySelector('#header-request').click()));
  form.addEventListener('submit',()=>{
    saveTask();const isOffice=kind()==='office';details.hidden=!isOffice;details.textContent='';
    if(!isOffice)return;
    const lines=[scaleLabels[state.scale],packingLabels[state.packing],'Сроки и доступ: '+(state.access.trim()||'предстоит уточнить по обоим адресам')];
    if(state.packing!=='unknown')lines.push(packingNotes[state.packing]);
    details.textContent='Уточнения по офису:\n'+lines.join('\n');
    document.querySelector('#next-step').textContent='Далее менеджер уточнит имущество, состав помощи, время и доступ по обоим адресам. '+(state.scale==='complex'?'Для крупного или сложного объекта предусмотрены осмотр, индивидуальная смета и план этапов. ':'')+'До заказа нужно согласовать работы, график, условия расчёта и приёмки. В прототипе эти договорённости не подтверждаются.';
  });
  const hint=form.querySelector('.form-hint');const notice=document.createElement('span');notice.className='oj-draft-notice';hint.append(notice);updateDraftNotice();
  render();
})();
