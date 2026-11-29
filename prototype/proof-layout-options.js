'use strict';
{
const layouts=['case-left','case-top','four-parts'];
const params=new URLSearchParams(location.search);
const initial=layouts.includes(params.get('layout'))?params.get('layout'):'case-top';
const host=document.querySelector('#proof-content');
const caseMarkup=`<article class="project-case"><div class="project-media" role="img" aria-label="Место для реального фото или видео корпоративного проекта М.Видео"><span>Фото или видео<br>с выполненного проекта</span></div><div class="project-caption"><p class="project-kind">Корпоративный проект</p><h3>М.Видео</h3><p>Перемещение подразделений в новый офис. Один из крупных проектов Move IT.</p><dl class="case-detail"><div><dt>Задача</dt><dd>Переезд подразделений</dd></div><div><dt>Объект</dt><dd>Новый офис более 11 700 м²</dd></div><div><dt>Материал</dt><dd>Видео выполненного проекта</dd></div></dl></div></article>`;
const argumentMarkup=[
`<article class="argument"><h3>Один менеджер<br>на весь переезд</h3><p>С ним согласуете работы, передаёте пожелания и обсуждаете изменения. У вашего заказа есть постоянный контакт.</p></article>`,
`<article class="argument"><h3>Учитываем условия<br>обоих адресов</h3><p>Заранее уточняем время работ, правила въезда, лифты и доступ. Планируем перевозку с учётом места отправления и нового адреса.</p></article>`,
`<article class="argument"><h3>Подробная смета:<br>видно, за что платите</h3><p>Показываем состав работ, транспорт, материалы и дополнительные расходы. Объясняем почасовой расчёт и что влияет на итоговую сумму.</p><div class="estimate-sample" aria-label="Место структуры будущего примера сметы без выдуманных цен"><p><span>Работы и транспорт</span><span>состав и время</span></p><p><span>Материалы</span><span>отдельно</span></p></div></article>`
];
function choose(layout){
 host.className='proof-content '+layout;
 host.innerHTML=caseMarkup+(layout==='four-parts'?argumentMarkup.join(''):`<div class="arguments">${argumentMarkup.join('')}</div>`);
 document.querySelectorAll('[data-layout]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.layout===layout));
 const url=new URL(location.href);url.searchParams.set('layout',layout);history.replaceState(null,'',url);
 document.querySelector('#layout-name').textContent=({ 'case-left':'Кейс слева', 'case-top':'Кейс сверху', 'four-parts':'Четыре акцента' })[layout];
}
document.querySelectorAll('[data-layout]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.layout)));
if(params.get('view')==='proof')document.body.classList.add('proof-only');
if(params.get('view')==='clean')document.body.classList.add('clean-review');
choose(initial);
}
