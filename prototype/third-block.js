'use strict';
(() => {
 const frame=document.querySelector('#apartment-journey-frame');
 const allowedOrigin=location.protocol==='file:'?'null':location.origin;
 let selected='private';try{const remembered=sessionStorage.getItem('moveit-current-direction');if(remembered==='office'||remembered==='private')selected=remembered;}catch{}
 let apartmentState=null;
 let apartmentComment='';
 const floorLabel=value=>value==='21+'?'выше 20-го этажа':/^[1-9]\d{0,2}$/.test(String(value))?value+'-й этаж':'этаж уточним';
 const safeFloor=value=>value==='21+'||/^[1-9]\d{0,2}$/.test(String(value))?String(value):'';
 const liftLabel=value=>({yes:'лифт есть, тип уточним',passenger:'пассажирский лифт',cargo:'грузовой лифт',no:'лифта нет',unknown:'лифт уточним'}[value]||'лифт уточним');
 const packing={company:'Упаковка Move IT',self:'Самостоятельная упаковка; без страхования компанией',partial:'Часть вещей упаковывает компания; страхование уточняется по предметам',unsure:'Помощь с выбором подготовки'};
 function chooseDirection(scroll=false){
  if(location.hash==='#office'||location.hash==='#private')selected=location.hash.slice(1);
  try{sessionStorage.setItem('moveit-current-direction',selected);}catch{}
  document.querySelector('#private').hidden=selected!=='private';
  document.querySelector('#office').hidden=selected!=='office';
  document.querySelectorAll('[data-direction]').forEach(link=>{if(link.dataset.direction===selected)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});
  if(scroll)requestAnimationFrame(()=>document.querySelector('#plan').scrollIntoView({block:'start'}));
 }
 window.addEventListener('hashchange',()=>{if(location.hash==='#office'||location.hash==='#private')chooseDirection(true);});chooseDirection(location.hash==='#office'||location.hash==='#private');
 window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow||event.origin!==allowedOrigin)return;
  if(event.data?.type==='moveit-apartment-height'){
   const height=event.data.height;if(Number.isFinite(height)&&height>=200&&height<=12000)frame.height=String(Math.ceil(height));
  }
  if(event.data?.type==='moveit-apartment-state'&&event.data.state?.schema===4){const incoming=event.data.state;apartmentState={...incoming,fromFloor:safeFloor(incoming.fromFloor),toFloor:safeFloor(incoming.toFloor)};for(const key of ['fromLift','toLift'])if(!['unknown','yes','passenger','cargo','no'].includes(apartmentState[key]))apartmentState[key]='unknown';apartmentState.insurance=incoming.insurance===true&&['company','partial'].includes(incoming.preparation);apartmentComment=typeof event.data.comment==='string'?event.data.comment.slice(0,4000):'';renderPrivateReview();}
  if(event.data?.type==='moveit-apartment-request'&&selected==='private')document.querySelector('#section-request').click();
 });
 const measure=()=>frame.contentWindow.postMessage({type:'moveit-measure'},allowedOrigin==='null'?'*':allowedOrigin);
 frame.addEventListener('load',measure);measure();
 const form=document.querySelector('#request-form');
 const privateReview=document.createElement('section');privateReview.className='private-request-review';privateReview.id='private-request-review';privateReview.setAttribute('aria-label','Выбранные работы квартирного переезда');privateReview.hidden=true;form.querySelector('fieldset.kind').after(privateReview);
 function renderPrivateReview(){
  if(!privateReview)return;privateReview.hidden=form.querySelector('[name="kind"]:checked')?.value!=='private'||!apartmentState;privateReview.replaceChildren();if(privateReview.hidden)return;
  const state=apartmentState,rows=[['Подготовка',(packing[state.preparation]||'Упаковку уточним с менеджером')+'\n'+(state.disassembly?'Нужна разборка мебели':'Разборка не выбрана')+(state.insurance?'\nОбсудить страхование':''),'prepare'],['Откуда',floorLabel(state.fromFloor)+', '+liftLabel(state.fromLift),'transport'],['На новом месте',floorLabel(state.toFloor)+', '+liftLabel(state.toLift)+'\n'+(state.assembly?'Нужна сборка мебели':'Сборка не выбрана'),'place']];
  for(const [label,value,stage]of rows){const row=document.createElement('div');row.className='private-review-row';const name=document.createElement('span');name.textContent=label;const text=document.createElement('p');text.textContent=value;const edit=document.createElement('button');edit.type='button';edit.textContent='Изменить';edit.setAttribute('aria-label','Изменить: '+label);edit.addEventListener('click',()=>{document.querySelector('#request-dialog').close();frame.contentWindow.postMessage({type:'moveit-edit-apartment',stage},allowedOrigin==='null'?'*':allowedOrigin);document.querySelector('#plan').scrollIntoView({block:'start'});});row.append(name,text,edit);privateReview.append(row);}
  const unknown=[];if(!state.preparation||state.preparation==='unsure')unknown.push('кто упакует вещи');if(!state.fromFloor)unknown.push('этаж отправления');if(!state.toFloor)unknown.push('этаж назначения');if(state.fromLift==='unknown')unknown.push('лифт по адресу отправления');if(state.toLift==='unknown')unknown.push('лифт по адресу назначения');
  const note=document.createElement('p');note.className='private-review-note';note.textContent=parseInt(state.toFloor,10)>2&&state.toLift==='no'?'Выбранный подъём недоступен: выше второго этажа нужен лифт. Условия необходимо изменить.':unknown.length?'Уточним с менеджером: '+unknown.join(', ')+'. Можно начать с уже известных деталей.':'Выбранный состав и почасовой расчёт согласуем до заказа. Проверим габариты мебели и доступность лифтов.';privateReview.append(note);
 }
 form.addEventListener('change',renderPrivateReview);document.querySelectorAll('#open-request,#header-request,#section-request').forEach(button=>button.addEventListener('click',renderPrivateReview));
 const resultSummary=document.querySelector('#result .summary');
 const selection=document.createElement('p');selection.id='result-selection';resultSummary.append(selection);
 form.addEventListener('submit',()=>{
  const kind=new FormData(form).get('kind');
  selection.textContent='';
  if(kind!=='private'||!apartmentState)return;
  const details=[];if(packing[apartmentState.preparation])details.push(packing[apartmentState.preparation]);
  if(apartmentState.insurance===true)details.push('Хочу обсудить страхование как отдельную услугу');
  if(apartmentState.disassembly===true)details.push('Нужна разборка мебели');
  if(apartmentState.assembly===true)details.push('Нужна сборка мебели');
  details.push('Откуда: '+floorLabel(apartmentState.fromFloor)+', '+liftLabel(apartmentState.fromLift));
  details.push('Куда: '+floorLabel(apartmentState.toFloor)+', '+liftLabel(apartmentState.toLift));
  if(apartmentComment&&apartmentComment!==form.querySelector('#task').value.trim())details.push('Комментарий из рассказа: '+apartmentComment);
  selection.textContent=details.length?'Выбрано для расчёта:\n'+details.join('\n'):'';
  if(parseInt(apartmentState.toFloor,10)>2&&apartmentState.toLift==='no')document.querySelector('#next-step').textContent='Выбранный подъём недоступен: выше второго этажа нужен лифт. Возможность выполнения заказа не подтверждена.';
  else if(parseInt(apartmentState.toFloor,10)>2&&!['yes','passenger','cargo'].includes(apartmentState.toLift))document.querySelector('#next-step').textContent='Для подъёма выше второго этажа нужен лифт. Уточним его наличие до согласования переезда.';
 });
 document.querySelectorAll('#open-request,#header-request').forEach(button=>button.addEventListener('click',()=>{
  if(apartmentState&&selected==='private'){form.querySelector('input[value="private"]').checked=true;if(!form.querySelector('#task').value)form.querySelector('#task').value=apartmentComment;}
  else if(selected==='office')form.querySelector('input[value="office"]').checked=true;
  renderPrivateReview();
 }));
 document.querySelector('#section-request').addEventListener('click',()=>{
  document.querySelector('#header-request').click();
  form.querySelector('input[value="'+selected+'"]').checked=true;
  form.dispatchEvent(new Event('change',{bubbles:true}));
  form.querySelector('#task').focus();
 });
 document.querySelector('.faq-contact a')?.addEventListener('click',event=>{event.preventDefault();document.querySelector('#section-request').click();});
})();
