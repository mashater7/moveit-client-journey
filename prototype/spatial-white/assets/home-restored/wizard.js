/* A new question-by-question UI. Existing apartment/office models still own request summaries. */
(()=>{
 'use strict';
 const read=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem(key))||fallback;}catch{return fallback;}};
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const packing={company:'Поручить упаковку Move IT',self:'Упаковать самостоятельно',partial:'Разделить подготовку',unsure:'Определить с менеджером'};
 const packingNote={company:'Страхование — отдельная услуга по желанию. Стоимость и условия согласуем до заказа.',self:'Самостоятельно упакованные вещи Move IT не страхует и, по заявленному условию компании, не несёт за них ответственность. Требования к упаковке и условия договора согласуйте до заказа.',partial:'Определим, кто готовит каждую группу вещей. Страхование и ответственность уточняются отдельно по согласованному составу.',unsure:'Менеджер поможет определить нужные работы и условия упаковки.'};
 const lifts={unknown:'Пока не знаю',cargo:'Грузовой',passenger:'Пассажирский',yes:'Есть, тип уточню',no:'Лифта нет'};
 const scale={unknown:'Масштаб уточним',small:'Небольшой офис',complex:'Крупный или сложный объект'};
 const defaults={schema:4,active:'prepare',preparation:null,disassembly:false,assembly:false,insurance:false,fromFloor:'',fromLift:'unknown',toFloor:'',toLift:'unknown'};
 function init(){
  const frame=document.querySelector('#apartment-journey-frame'),plan=document.querySelector('#plan');if(!frame||!plan)return;
  const savedPrivate=read('moveit-prototype-apartment-v1',{}),savedWizard=read('moveit-home-wizard-v2',{});
  let privateState={...defaults,...savedPrivate.modelContent},comment=savedPrivate.privateContent?.comment||'';
  let officeInsurance=!!savedWizard.officeInsurance;
  const cartoon=()=>document.documentElement.dataset.homeVisual==='cartoon';
  let branch=document.querySelector('#office').hidden?'private':'office';
  const steps={private:Math.min(4,Math.max(0,Number(savedWizard.private)||0)),office:Math.min(5,Math.max(0,Number(savedWizard.office)||0))};
  const host=document.createElement('section');host.className='journey-wizard';host.setAttribute('aria-label','Выбор работ для переезда');
  host.innerHTML='<aside class="wizard-sidebar"><p class="wizard-kicker">Ваш переезд</p><div class="wizard-illustration" aria-hidden="true"></div><div class="wizard-summary" aria-live="polite"></div><p class="wizard-sidebar-note">Стоимость рассчитывается индивидуально.<br>Оплата почасовая.</p></aside><div class="wizard-main"><div class="wizard-progress"><span></span><progress max="5" value="1" aria-label="Ход выбора работ"></progress></div><h3 class="wizard-step-title" tabindex="-1"></h3><p class="wizard-hint"></p><div class="wizard-content"></div><nav class="wizard-nav" aria-label="Шаги планирования"><button type="button" class="wizard-back">← Назад</button><button type="button" class="wizard-next">Далее →</button></nav></div>';
  plan.querySelector('.journey-heading').after(host);plan.classList.add('has-new-wizard');
  const call=document.createElement('a');call.className='wizard-call';call.href='tel:+74953624905';call.textContent='Позвонить';call.hidden=true;host.querySelector('.wizard-nav').append(call);
  const content=host.querySelector('.wizard-content'),title=host.querySelector('h3');
  const field=(key,label,value,options)=>'<label>'+label+(options?'<select data-wizard-field="'+key+'" aria-label="'+label+'">'+Object.entries(options).map(([v,l])=>'<option value="'+v+'"'+(value===v?' selected':'')+'>'+l+'</option>').join('')+'</select>':'<input data-wizard-field="'+key+'" aria-label="'+label+'" value="'+esc(value)+'" inputmode="numeric" maxlength="3">')+'</label>';
  const choices=(key,values,current)=>{
   const compact=document.documentElement.dataset.homeVisual==='cartoon';
   const labels=compact?(key==='preparation'?{company:'Поручить Move IT',self:'Упакую сам',partial:'Часть подготовлю сам',unsure:'Решу с менеджером'}:key==='packing'?{company:'Поручим Move IT',self:'Подготовим сами',partial:'Часть подготовим сами',unknown:'Решим с менеджером'}:{}):{};
   return '<div class="wizard-options">'+Object.entries(values).map(([v,l],i)=>'<button class="wizard-option" type="button" data-wizard-choice="'+key+'" data-value="'+v+'" aria-label="'+esc(l)+'" aria-pressed="'+(current===v)+'">'+(compact?'':'<span class="wizard-option-number" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span>')+'<span>'+(labels[v]||l)+'</span><b aria-hidden="true">'+(current===v?'✓':compact?'':'↗')+'</b></button>').join('')+'</div>';
  };
  const check=(key,label,on)=>'<label class="wizard-check"><input type="checkbox" data-wizard-field="'+key+'"'+(on?' checked':'')+'><span>'+label+'</span></label>';
  const floorOK=v=>v===''||/^(?:[1-9]\d{0,2}|21\+)$/.test(String(v));
  const office=()=>window.moveitOfficeModel?.get()||{};
  const officeField=id=>document.querySelector('#office-request-'+id);
  const floorText=key=>privateState[key]?privateState[key]+' этаж':'Этаж уточним';
  const liftCondition=()=>parseInt(privateState.toFloor,10)>2?(privateState.toLift==='no'?'Выбранный подъём недоступен: выше второго этажа нужен лифт. Условия нужно изменить.':privateState.toLift==='unknown'?'Для подъёма выше второго этажа нужен лифт. Пока его наличие не уточнено, подъём согласовать нельзя.':'Уточним, помещается ли мебель в лифт и разрешено ли им пользоваться.'):'Подъём выше второго этажа — только при наличии лифта.';
  function save(){
   try{sessionStorage.setItem('moveit-home-wizard-v2',JSON.stringify({...steps,officeInsurance}));}catch{}
   if(branch==='private'){
    privateState.active=['prepare','prepare','transport','place','place'][steps.private];
    const snapshot={modelContent:{...privateState,schema:4},privateContent:{planOpen:false,article:null,comment}};
    try{sessionStorage.setItem('moveit-prototype-apartment-v1',JSON.stringify(snapshot));}catch{}
    frame.contentWindow.postMessage({type:'moveit-set-apartment',snapshot},location.protocol==='file:'?'*':location.origin);
   }
  }
  function summary(){
   const rows=branch==='private'?[
    ['Упаковка',packing[privateState.preparation]||'Уточним с менеджером',0],
    ['Мебель',[privateState.disassembly?'Разборка':'',privateState.assembly?'Сборка':''].filter(Boolean).join(' · ')||'Работы не выбраны',1],
    ['Откуда',floorText('fromFloor')+' · '+lifts[privateState.fromLift],2],
    ['Куда',floorText('toFloor')+' · '+lifts[privateState.toLift],3]
   ]:[['Масштаб',scale[officeField('scale')?.value]||scale.unknown,0],['Упаковка',packing[officeField('packing')?.value]||packing.unsure,1],['Работы',[office().disassembly?'Разборка':'',office().marking?'Маркировка':'',office().assembly?'Сборка':'',office().placement?'Расстановка':''].filter(Boolean).join(' · ')||'Уточним с менеджером',2],['Адреса',office().multiSource?'Два адреса отправления':'Один адрес отправления',3]];
   if(branch==='private'&&privateState.insurance)rows.splice(1,0,['Страхование','Обсудить как отдельную услугу',0]);
   if(branch==='office'&&officeInsurance)rows.splice(2,0,['Страхование','Обсудить как отдельную услугу',1]);
   return '<dl>'+rows.map(([l,v,s])=>'<div><dt>'+l+'</dt><dd>'+esc(v)+'</dd><button type="button" data-wizard-step="'+s+'" aria-label="Изменить: '+l+'">Изменить</button></div>').join('')+'</dl>';
  }
  function updateSummary(){host.querySelector('.wizard-summary').innerHTML=summary();}
  function packingFeedback(value,isOffice=false){
   if(!value||['unsure','unknown'].includes(value))return '';
   const titles={company:'Добавим страхование?',self:'Готовите вещи сами',partial:'Разделим подготовку'};
   let note=packingNote[value];
   if(value==='partial')note='Определим, какие вещи подготовите вы, а какие — команда. Самостоятельно упакованные вещи Move IT не страхует. Условия для остальных вещей и ответственность согласуем отдельно.';
   const insurance=value==='company'?check(isOffice?'officeInsurance':'insurance','Хочу обсудить страхование',isOffice?officeInsurance:privateState.insurance):'';
   const guide=['self','partial'].includes(value)?'<a class="wizard-guide" href="'+(isOffice?'#guide/documents':'#guide/boxes')+'">'+(isOffice?'Как подготовить документы':'Как упаковать вещи')+'</a>':'';
   return '<section class="wizard-packing-reveal" aria-label="Условия выбранной упаковки"><h4>'+titles[value]+'</h4><p class="wizard-note">'+note+'</p>'+insurance+guide+'</section>';
  }
  function receipt(){return '<div class="wizard-receipt"><strong class="wizard-receipt-brand">MOVE IT.</strong><p class="wizard-receipt-heading">Предварительная смета</p><div class="wizard-review">'+summary()+'</div><p class="wizard-receipt-total">Оплата почасовая<strong>Стоимость рассчитаем индивидуально</strong></p></div>';}
  function address(prefix){
   const key=prefix+'Floor',floor=cartoon()?'<div class="wizard-floor-field"><label for="wizard-'+key+'">Этаж — можно уточнить позже</label><div class="wizard-floor-control"><input id="wizard-'+key+'" data-wizard-field="'+key+'" inputmode="numeric" maxlength="3" value="'+esc(privateState[key])+'" placeholder="Не знаю" aria-label="Этаж квартиры — необязательно"><button class="wizard-floor-toggle" type="button" data-floor-toggle aria-expanded="false" aria-controls="floor-grid-'+prefix+'">Выбрать этаж</button></div><div class="wizard-floor-grid" id="floor-grid-'+prefix+'" hidden>'+[...Array.from({length:20},(_,i)=>String(i+1)),'21+',''].map(value=>'<button type="button" data-floor-value="'+value+'" aria-pressed="'+(privateState[key]===value)+'">'+(value||'Пока не знаю')+'</button>').join('')+'</div></div>':field(key,'Этаж квартиры — необязательно',privateState[key]);
   return '<div class="wizard-fields">'+floor+field(prefix+'Lift','Какой лифт доступен?',privateState[prefix+'Lift'],lifts)+'</div><p class="wizard-error" role="alert" hidden>Укажите номер этажа, например 19, или оставьте поле пустым.</p><p class="wizard-note">'+(prefix==='to'?liftCondition():'Машина везёт только ваш заказ. Въезд и разрешённые часы уточним до переезда.')+'</p>';
  }
  function officeAddress(key){
   const s=office(),api=window.moveitOfficeModel;
   return '<div class="wizard-fields">'+field('object:'+key,'Тип объекта',s.objects?.[key]||'unknown',api?.objectTypes||{unknown:'Уточним'})+'<label>Разрешённые часы работ<input data-wizard-field="window:'+key+'" value="'+esc(s.windows?.[key])+'" maxlength="180" placeholder="Например, после 19:00"></label><label class="wizard-wide">Правила доступа — необязательно<textarea data-wizard-field="access:'+key+'" maxlength="180" placeholder="Пропуска, парковка, лифты, высота въезда">'+esc(s.accessNotes?.[key])+'</textarea></label></div><div class="wizard-checks">'+Object.entries(api?.ruleLabels||{}).map(([v,l])=>check('rule:'+key+':'+v,l,s.accessRules?.[key]?.includes(v))).join('')+'</div>';
  }
  function render(focus=false){
   const n=steps[branch],last=branch==='private'?4:5,s=office();let h,hint,html;
   if(branch==='private'){
    if(n===0){h='Кто упакует вещи?';hint='Выберите нужную помощь. Решение можно изменить.';html=choices('preparation',packing,privateState.preparation)+(cartoon()?packingFeedback(privateState.preparation):'<p class="wizard-note">'+(packingNote[privateState.preparation]||'Упаковку можно поручить команде, сделать самостоятельно или разделить.')+'</p>'+(['company','partial'].includes(privateState.preparation)?check('insurance','Обсудить страхование как отдельную услугу',privateState.insurance):'')+(['self','partial'].includes(privateState.preparation)?'<a class="wizard-guide" href="#guide/boxes">Инструкция: коробки и маркировка ↗</a>':''));}
    if(n===1){h='Какая помощь с мебелью нужна?';hint='Отметьте работы, которые хотите включить в расчёт.';html='<div class="wizard-checks">'+check('disassembly','Разобрать мебель перед перевозкой',privateState.disassembly)+check('assembly','Собрать мебель на новом месте',privateState.assembly)+'</div><p class="wizard-note">Распаковка мебели идёт в оплачиваемое время. Личные вещи из коробок вы разложите сами. Такелаж рассчитывается индивидуально.</p>';}
    if(n===2){h='Откуда забираем вещи?';hint='Заполните то, что известно. Остальное уточним с менеджером.';html=address('from');}
    if(n===3){h='Куда поднимаем вещи?';hint='Доступ к новому адресу влияет на возможность выполнения работ.';html=address('to');}
    if(n===4){h=cartoon()?'Ваш переезд':'Проверьте состав работ';hint=cartoon()?'Проверьте выбранные работы перед расчётом.':'Передадим выбранное в форму запроса.';html=(cartoon()?receipt():'<div class="wizard-review">'+summary()+'</div>')+'<p class="wizard-note" role="status">'+liftCondition()+'</p><p class="wizard-hint">Работы, почасовой расчёт, транспорт и материалы согласуем до заказа. Запрос не означает подтверждение переезда.</p>';}
   }else{
    if(n===0){h='Какой переезд планирует компания?';hint='Небольшой офис, крупный объект и архив сохраняют свои условия.';html=choices('scale',scale,officeField('scale')?.value||'unknown')+'<p class="wizard-note">'+(officeField('scale')?.value==='complex'?'Для крупного или сложного объекта предусмотрены осмотр, индивидуальная смета, план этапов и бригадир.':'Состав имущества, время и доступ по обоим адресам уточним до заказа.')+'</p>';}
    if(n===1){h='Кто подготовит имущество?';hint='Работы вашей команды и Move IT согласуем заранее.';const p=officeField('packing')?.value||'unknown';html=choices('packing',{company:packing.company,self:'Подготовят наши сотрудники',partial:packing.partial,unknown:packing.unsure},p)+(cartoon()?packingFeedback(p,true):'<p class="wizard-note">'+packingNote[p==='unknown'?'unsure':p]+'</p>'+(['self','partial'].includes(p)?'<a class="wizard-guide" href="#guide/documents">Инструкция: документы и архив ↗</a>':''));}
    if(n===2){h='Что поручить команде?';hint='Состав работ можно изменить перед запросом.';html='<div class="wizard-checks">'+['disassembly','marking','assembly','placement'].map((k,i)=>check(k,['Разобрать мебель','Маркировать по отделам','Собрать мебель','Расставить по отделам'][i],s[k])).join('')+'</div><p class="wizard-note">Технику подключают ваши специалисты; личные вещи распаковывают сотрудники.</p>';}
    if(n===3){h='Откуда забираем имущество?';hint='Учитываем режим работы и доступ каждого объекта.';html=check('multiSource','Забираем с двух адресов',s.multiSource)+check('workingDuringMove','Офис продолжает работать во время переезда',s.workingDuringMove)+choices('timePreference',{'':'Время уточним','after-work':'После работы',weekend:'В выходные'},s.timePreference)+officeAddress('from')+(s.multiSource?'<h4>Второй адрес отправления</h4>'+officeAddress('extra'):'');}
    if(n===4){h='Какие условия на новом месте?';hint='Часы приёмки, лифты и пропуска согласуем до переезда.';html=officeAddress('to')+'<p class="wizard-note">Пропуска обеспечивает заказчик. Выше второго этажа нужен подходящий лифт. График ещё не согласован.</p>';}
    if(n===5){h=cartoon()?'Ваш переезд':'Проверьте состав работ';hint='Выбранные работы и условия попадут в форму запроса.';html=(cartoon()?receipt():'<div class="wizard-review">'+summary()+'</div>')+'<p class="wizard-note">'+(officeField('scale')?.value==='complex'?'Осмотр, индивидуальная смета и план этапов. ':'')+'Почасовой расчёт, сроки и доступ согласуем до заказа.</p>';}
   }
   title.textContent=h;host.querySelector('.wizard-hint').textContent=hint;content.innerHTML=html;
   host.dataset.branch=branch;host.dataset.step=n;host.dataset.packing=branch==='private'?(privateState.preparation||''):(officeField('packing')?.value||'unknown');host.querySelector('.wizard-kicker').textContent=branch==='private'?'Квартирный переезд':'Переезд компании';
   host.querySelector('.wizard-progress span').textContent='Шаг '+(n+1)+' из '+(last+1);
   const progress=host.querySelector('progress');progress.max=last+1;progress.value=n+1;
   host.querySelector('.wizard-back').disabled=n===0;host.querySelector('.wizard-back').textContent=cartoon()?'Назад':'← Назад';host.querySelector('.wizard-next').textContent=cartoon()?(n===last?'Оставить заявку на смету':'Далее'):(n===last?'Перейти к запросу ↗':'Далее →');call.hidden=!(cartoon()&&n===last);host.querySelector('.wizard-nav').dataset.final=String(cartoon()&&n===last);
   updateSummary();if(focus)title.focus({preventScroll:true});
  }
  function officeSetField(id,value){const el=officeField(id);if(el){el.value=value;el.dispatchEvent(new Event(id==='access'?'input':'change',{bubbles:true}));}}
  host.addEventListener('click',event=>{
   const floorButton=event.target.closest('[data-floor-toggle]'),floorChoice=event.target.closest('[data-floor-value]'),floorInput=event.target.closest('.wizard-floor-control input');
   if(floorButton||floorInput){const group=(floorButton||floorInput).closest('.wizard-floor-field'),grid=group.querySelector('.wizard-floor-grid'),toggle=group.querySelector('[data-floor-toggle]');grid.hidden=floorInput?false:!grid.hidden;toggle.setAttribute('aria-expanded',String(!grid.hidden));return;}
   if(floorChoice){const group=floorChoice.closest('.wizard-floor-field'),input=group.querySelector('input');input.value=floorChoice.dataset.floorValue;input.dispatchEvent(new Event('input',{bubbles:true}));group.querySelector('.wizard-floor-grid').hidden=true;group.querySelector('[data-floor-toggle]').setAttribute('aria-expanded','false');input.focus({preventScroll:true});return;}
   const step=event.target.closest('[data-wizard-step]');if(step){steps[branch]=Number(step.dataset.wizardStep);render(true);save();return;}
   const choice=event.target.closest('[data-wizard-choice]');if(choice){const k=choice.dataset.wizardChoice,v=choice.dataset.value;if(branch==='private'){privateState[k]=v;if(v!=='company')privateState.insurance=false;}else if(k==='timePreference')window.moveitOfficeModel.set({timePreference:v});else{officeSetField(k,v);if(k==='packing'&&v!=='company')officeInsurance=false;}render();host.querySelector('[data-wizard-choice="'+k+'"][data-value="'+v+'"]')?.focus({preventScroll:true});save();if(cartoon())host.querySelector('.wizard-packing-reveal')?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});}
  });
  function updateField(event){
   const el=event.target,k=el.dataset.wizardField;if(!k)return;const value=el.type==='checkbox'?el.checked:el.value;
   if(branch==='private'){
    privateState[k]=value;
    if(k.endsWith('Floor')){const valid=floorOK(value);el.setAttribute('aria-invalid',String(!valid));content.querySelector('.wizard-error').hidden=valid;}
    if(k.startsWith('to'))content.querySelector('.wizard-note').textContent=liftCondition();
   }else if(k==='officeInsurance'){officeInsurance=value;}else{
    const [group,address,rule]=k.split(':'),s=office();
    if(group==='window')window.moveitOfficeModel.set({windows:{[address]:value}});
    else if(group==='access')window.moveitOfficeModel.set({accessNotes:{[address]:value}});
    else if(group==='object')window.moveitOfficeModel.set({objects:{[address]:value}});
    else if(group==='rule')window.moveitOfficeModel.set({accessRules:{[address]:value?[...(s.accessRules[address]||[]),rule]:(s.accessRules[address]||[]).filter(v=>v!==rule)}});
    else window.moveitOfficeModel.set({[k]:value});
   }
   updateSummary();save();if(branch==='office'&&k==='multiSource')render();
  }
  content.addEventListener('input',e=>{if(e.target.matches('input:not([type=checkbox]),textarea'))updateField(e);});
  content.addEventListener('change',e=>{if(e.target.matches('select,input[type=checkbox]'))updateField(e);});
  content.addEventListener('keydown',e=>{const group=e.target.closest('.wizard-floor-field');if(!group)return;const grid=group.querySelector('.wizard-floor-grid'),toggle=group.querySelector('[data-floor-toggle]');if(e.key==='Escape'){grid.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}if(e.key==='ArrowDown'&&e.target.matches('input')){e.preventDefault();grid.hidden=false;toggle.setAttribute('aria-expanded','true');(grid.querySelector('[aria-pressed=true]')||grid.querySelector('button')).focus();}});
  host.querySelector('.wizard-back').addEventListener('click',()=>{steps[branch]=Math.max(0,steps[branch]-1);render(true);save();});
  host.querySelector('.wizard-next').addEventListener('click',()=>{
   if(branch==='private'&&[2,3].includes(steps.private)){
    const input=content.querySelector('input');if(!floorOK(input.value)){input.setAttribute('aria-invalid','true');content.querySelector('.wizard-error').hidden=false;input.focus();return;}
   }
   if(steps[branch]<(branch==='private'?4:5)){steps[branch]++;render(true);save();}
   else{save();document.querySelector('#header-request').click();if(cartoon()&&branch==='office'&&officeInsurance){const task=document.querySelector('#task');if(!task.value.includes('Обсудить страхование как отдельную услугу'))task.value=(task.value.trim()+'\nОбсудить страхование как отдельную услугу.').trim();}}
  });
  function direction(){const next=document.querySelector('#office').hidden?'private':'office';if(next!==branch){branch=next;render();}}
  window.addEventListener('hashchange',()=>setTimeout(direction,0));
  frame.addEventListener('load',()=>{if(branch==='private')save();});
  // The request review keeps its Edit buttons, now returning to the corresponding new question.
  window.addEventListener('message',e=>{if(e.source!==frame.contentWindow)return;if(e.data?.type==='moveit-home-edit-private'){branch='private';steps.private={prepare:0,transport:2,place:3}[e.data.stage]||0;render(true);}});
  document.querySelector('#request-dialog').addEventListener('click',e=>{const edit=e.target.closest('#office-request-review button,#office-schedule-summary button');if(!edit)return;setTimeout(()=>{branch='office';steps.office=/врем|доступ/i.test(edit.textContent)?3:2;render(true);},0);});
  window.moveitHomeWizard={get state(){return{branch,steps:{...steps},private:{...privateState},office:office()};},go(n){steps[branch]=Math.max(0,Math.min(branch==='private'?4:5,n));render(true);save();}};
  window.addEventListener('moveit-home-appearance',()=>render());
  render();save();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
