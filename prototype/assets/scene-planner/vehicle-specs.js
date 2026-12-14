/* Temporary competitor examples, explicitly requested on 14 December 2026.
 * Source: https://yakutsk.azbuka-pereezda.ru/avtopark/
 * These are prototype examples, not confirmed specifications of Move IT vehicles.
 */
(()=>{
 'use strict';
 const specs=[
  {name:'Компактный фургон',load:'1,5 т',length:'4 м',width:'2 м',height:'2 м'},
  {name:'Мебельный фургон',load:'3 т',length:'5 м',width:'2,2 м',height:'2,2 м'},
  {name:'Вместительный автомобиль',load:'5 т',length:'6 м',width:'2,4 м',height:'2,5 м'}
 ];
 const metrics=s=>`<dl class="vehicle-specs"><div class="vehicle-payload"><dt>Грузоподъёмность</dt><dd>${s.load}</dd></div><div><dt>Длина кузова</dt><dd>${s.length}</dd></div><div><dt>Ширина кузова</dt><dd>${s.width}</dd></div><div><dt>Высота кузова</dt><dd>${s.height}</dd></div></dl>`;
 const fleet=document.querySelector('#our-vehicles');
 if(fleet){
  const grid=document.createElement('div');grid.className='vehicle-spec-grid';
  grid.innerHTML=specs.map(s=>`<article><h3>${s.name}</h3>${metrics(s)}</article>`).join('');
  fleet.querySelector('.feedback-fleet-note').before(grid);
  fleet.querySelector('.feedback-fleet-note').textContent='Примеры транспорта для подбора. Конкретную машину и число рейсов согласуем при расчёте.';
 }
 document.querySelectorAll('#transport .transport-grid>figure').forEach((card,i)=>{if(specs[i])card.querySelector('figcaption').insertAdjacentHTML('beforeend',metrics(specs[i]));});
 const note=document.querySelector('#transport .transport-note');if(note)note.textContent='Примеры транспорта для подбора. Конкретную машину и число рейсов согласуем при расчёте.';
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('vehicle-specs.css?v=1',document.currentScript.src);document.head.append(css);
})();
